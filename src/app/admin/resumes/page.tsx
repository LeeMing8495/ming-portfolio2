import type { Metadata } from "next";
import Link from "next/link";
import { Github } from "lucide-react";
import { adminSession, authConfigured } from "@/lib/resume-admin-auth";
import { resumes } from "@/lib/resumes";
import { ResumeAdmin } from "@/components/resume-admin";
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Resume administration",
  robots: { index: false, follow: false },
};
export default async function ResumeAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await adminSession();
  const params = await searchParams;
  return (
    <main id="main" className="resume-admin-shell">
      <Link href="/#resumes" className="text-link">
        ← Back to portfolio
      </Link>
      <header className="resume-admin-header">
        <div>
          <span className="eyebrow">WEI CHEN / ADMIN</span>
          <h1>Manage resumes</h1>
          <p>Preview and publish a new PDF for each role.</p>
        </div>
        {session && (
          <form action="/api/admin/auth/logout" method="post">
            <button className="button-secondary" type="submit">
              Sign out
            </button>
          </form>
        )}
      </header>
      {session ? (
        <ResumeAdmin
          roles={resumes.map(({ slug, title }) => ({ slug, title }))}
          storageReady={Boolean(process.env.BLOB_READ_WRITE_TOKEN)}
        />
      ) : (
        <section className="admin-login">
          <Github size={36} />
          <h2>Sign in with GitHub</h2>
          <p>
            Access is restricted to <strong>@supereact</strong>.
          </p>
          {params.error && (
            <p role="alert" className="admin-error">
              Sign-in failed or this account is not allowed. Please try again
              with @supereact.
            </p>
          )}
          {authConfigured() ? (
            <a className="button-primary" href="/api/admin/auth/login">
              <Github size={18} /> Continue with GitHub
            </a>
          ) : (
            <p>
              Admin sign-in is awaiting setup. Follow the resume administration
              setup in the project README.
            </p>
          )}
        </section>
      )}
    </main>
  );
}
