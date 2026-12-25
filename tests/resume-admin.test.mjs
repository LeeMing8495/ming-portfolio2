import { build } from "esbuild";
import { mkdtemp, rm, readFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
import { test, after } from "node:test";
import { PDFDocument } from "pdf-lib";

// Bundle application routes with ONLY the network/storage and cookie boundaries replaced.
const dir = await mkdtemp(path.join(process.cwd(), ".resume-tests-"));
const outfile = path.join(dir, "routes.mjs");
await build({
  stdin: {
    contents: `
export * from './src/lib/resume-admin-auth';
export * from './src/lib/resume-storage';
export { POST as publish } from './src/app/api/admin/resumes/[slug]/route';
export { GET as deliver } from './src/app/api/resumes/[slug]/route';
export { GET as login } from './src/app/api/admin/auth/login/route';
export { GET as callback } from './src/app/api/admin/auth/callback/route';
`,
    resolveDir: process.cwd(),
    loader: "ts",
  },
  outfile,
  bundle: true,
  platform: "node",
  format: "esm",
  packages: "external",
  plugins: [
    {
      name: "boundaries",
      setup(build) {
        build.onResolve({ filter: /^next\/server$/ }, () => ({
          path: "next/server.js",
          external: true,
        }));
        build.onResolve(
          { filter: /^(next\/headers|@vercel\/blob)$/ },
          (args) => ({ path: args.path, namespace: "mock" }),
        );
        build.onLoad({ filter: /.*/, namespace: "mock" }, (args) => ({
          loader: "js",
          contents:
            args.path === "next/headers"
              ? `export async function cookies(){return {get:(key)=>globalThis.__cookies.get(key)}}`
              : `export async function put(...args){return globalThis.__put(...args)}; export async function get(...args){return globalThis.__get(...args)}`,
        }));
      },
    },
  ],
});
const app = await import(pathToFileURL(outfile));
process.env.GITHUB_ADMIN_CLIENT_ID = "test-id";
process.env.GITHUB_ADMIN_CLIENT_SECRET = "test-secret";
process.env.ADMIN_SESSION_SECRET =
  "test-only-session-secret-32-characters-long";
process.env.ADMIN_BASE_URL = "http://localhost:3000";
process.env.BLOB_READ_WRITE_TOKEN = "test-only";
globalThis.__cookies = new Map();
const slug = "applied-ai-engineer";
const params = { params: Promise.resolve({ slug }) };
const pdf = await PDFDocument.create();
pdf.addPage();
const bytes = await pdf.save();
const request = (data = bytes, origin = "http://localhost:3000") =>
  new Request("http://localhost:3000/api/admin/resumes/" + slug, {
    method: "POST",
    headers: { origin, "Content-Type": "application/pdf" },
    body: data,
  });
async function owner() {
  globalThis.__cookies.set(app.SESSION_COOKIE, {
    value: await app.signAdminToken(app.OWNER, "session", 60),
  });
}

test("signed sessions reject tampering, wrong owner, expiration and wrong purpose", async () => {
  await owner();
  assert.ok(await app.adminSession());
  globalThis.__cookies.set(app.SESSION_COOKIE, {
    value: await app.signAdminToken(
      { login: "supereact", id: 123 },
      "session",
      60,
    ),
  });
  assert.equal(await app.adminSession(), null);
  globalThis.__cookies.set(app.SESSION_COOKIE, {
    value: await app.signAdminToken(app.OWNER, "session", -1),
  });
  assert.equal(await app.adminSession(), null);
  globalThis.__cookies.set(app.SESSION_COOKIE, {
    value: await app.signAdminToken(app.OWNER, "oauth", 60),
  });
  assert.equal(await app.adminSession(), null);
  globalThis.__cookies.set(app.SESSION_COOKIE, { value: "tampered" });
  assert.equal(await app.adminSession(), null);
});
test("OAuth login uses PKCE, state and a limited verification cookie", async () => {
  const response = await app.login();
  const url = new URL(response.headers.get("location"));
  assert.equal(url.origin, "https://github.com");
  assert.equal(url.searchParams.get("code_challenge_method"), "S256");
  assert.ok(url.searchParams.get("state"));
  assert.equal(url.searchParams.get("scope"), null);
  assert.match(response.headers.get("set-cookie"), /HttpOnly/i);
});
test("OAuth callback denies missing state and another account; accepts only permanent owner ID", async () => {
  const originalFetch = globalThis.fetch;
  try {
    const verifier = app.randomToken();
    const state = app.randomToken();
    globalThis.__cookies.set(app.OAUTH_COOKIE, {
      value: await app.signAdminToken({ verifier, state }, "oauth", 60),
    });
    let calls = 0;
    let user = { login: "supereact", id: 1 };
    globalThis.fetch = async (url, options) => {
      calls++;
      if (String(url).includes("access_token")) {
        assert.equal(JSON.parse(options.body).code_verifier, verifier);
        return Response.json({ access_token: "not-real" });
      }
      return Response.json(user);
    };
    let result = await app.callback(
      new Request(
        "http://localhost:3000/api/admin/auth/callback?code=test&state=wrong",
      ),
    );
    assert.equal(calls, 0);
    assert.match(result.headers.get("location"), /error=signin/);
    const url = `http://localhost:3000/api/admin/auth/callback?code=test&state=${state}`;
    result = await app.callback(new Request(url));
    assert.match(result.headers.get("location"), /error=signin/);
    user = app.OWNER;
    result = await app.callback(new Request(url));
    assert.equal(
      result.headers.get("location"),
      "http://localhost:3000/admin/resumes",
    );
    assert.ok(result.cookies.get(app.SESSION_COOKIE)?.value);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
test("PDF validation rejects empty, oversized, malformed and encrypted files", async () => {
  await app.validateResume(bytes);
  for (const invalid of [
    new Uint8Array(),
    new Uint8Array(app.MAX_RESUME_BYTES + 1),
    new TextEncoder().encode("%PDF-1.7\ninvalid"),
    new TextEncoder().encode("not a pdf"),
  ])
    await assert.rejects(app.validateResume(invalid));
  // PDF parser recognizes an encryption dictionary and refuses to load it.
  const protectedPdf = await PDFDocument.create();
  protectedPdf.addPage();
  const { PDFName } = await import("pdf-lib");
  protectedPdf.context.trailerInfo.Encrypt = protectedPdf.context.register(
    protectedPdf.context.obj({ Filter: PDFName.of("Standard") }),
  );
  await assert.rejects(app.validateResume(await protectedPdf.save()));
});
test("publishing enforces authentication, origin, role and PDF before any storage write", async () => {
  let writes = 0;
  globalThis.__put = async () => {
    writes++;
  };
  globalThis.__cookies.clear();
  assert.equal((await app.publish(request(), params)).status, 401);
  await owner();
  assert.equal(
    (await app.publish(request(bytes, "https://evil.example"), params)).status,
    403,
  );
  assert.equal(
    (
      await app.publish(request(), {
        params: Promise.resolve({ slug: "../other" }),
      })
    ).status,
    404,
  );
  assert.equal(
    (await app.publish(request(new TextEncoder().encode("bad")), params))
      .status,
    400,
  );
  assert.equal(
    (
      await app.publish(
        request(new Uint8Array(app.MAX_RESUME_BYTES + 1)),
        params,
      )
    ).status,
    400,
  );
  assert.equal(writes, 0);
  globalThis.__put = async (pathname, data, options) => {
    writes++;
    assert.equal(pathname, "resumes/published/applied-ai-engineer.pdf");
    assert.equal(options.access, "private");
    assert.equal(options.allowOverwrite, true);
    assert.equal(data.length, bytes.length);
  };
  assert.equal((await app.publish(request(), params)).status, 200);
  assert.equal(writes, 1);
  globalThis.__put = async () => {
    throw new Error("provider failed");
  };
  assert.equal((await app.publish(request(), params)).status, 502);
});
test("public delivery uses latest private file, falls back only when missing, and disables caching", async () => {
  globalThis.__get = async (_path, options) => {
    assert.equal(options.useCache, false);
    return { statusCode: 200, stream: new Blob([bytes]).stream() };
  };
  let response = await app.deliver(new Request("http://localhost"), params);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal((await response.arrayBuffer()).byteLength, bytes.length);
  globalThis.__get = async () => null;
  response = await app.deliver(new Request("http://localhost"), params);
  assert.equal(response.status, 200);
  const fallback = await readFile("public/resumes/applied-ai-engineer.pdf");
  assert.equal((await response.arrayBuffer()).byteLength, fallback.length);
  globalThis.__get = async () => {
    throw new Error("storage down");
  };
  assert.equal(
    (await app.deliver(new Request("http://localhost"), params)).status,
    503,
  );
});
test("missing auth configuration fails closed", async () => {
  delete process.env.ADMIN_SESSION_SECRET;
  assert.equal(app.authConfigured(), false);
  assert.equal(await app.adminSession(), null);
  assert.equal((await app.login()).status, 503);
});

after(() => rm(dir, { recursive: true, force: true }));
