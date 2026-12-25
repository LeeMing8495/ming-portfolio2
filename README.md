# Applied AI Engineer Portfolio

A Next.js App Router portfolio customized from the [official Magic UI Portfolio](https://github.com/magicuidesign/portfolio). Retains its React, TypeScript, Tailwind CSS, shadcn/ui, Motion, and Content Collections MDX foundation. Original MIT license is retained.

## Setup

Use **Linux Node.js 22+ inside WSL**, or run entirely on Windows; do not mix Windows npm with a Linux checkout.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. For validation:

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

The type-check command generates Content Collections types first, so it works in a fresh checkout.

## Edit content

- `src/data/resume.tsx`: typed personal details, skills, experience, projects, metrics, contact links, and resume paths. Replace `[YOUR_NAME]`, `[YOUR_EMAIL]`, and `[YOUR_GITHUB_URL]`. Unconfigured links are hidden. Use full HTTPS URLs for social/project links.
- `src/app/globals.css`: shared layout, interactions, and reduced-motion styles. `src/app/console-theme.css` defines the navy/cyan engineering-console theme and responsive panels.
- `src/components/ai-workflow.tsx`: conceptual diagrams, not actual production topology or screenshots.
- `public/resumes/`: add `applied-ai-engineer.pdf`, `backend-software-engineer.pdf`, and `full-stack-software-engineer.pdf`, or update the configured paths. Each card opens an accessible popup on the current page with a locally bundled PDF.js viewer, zoom and page controls, and an explicit Download action. Clicking a card does not navigate or download. Escape, the close button, or clicking the backdrop dismisses the popup and restores focus. PDF pages render directly in the site without a browser PDF plugin. Preview and download controls appear only for existing files; missing roles show an unavailable message. Use one `.pdf` extension (not `.pdf.pdf`). Rebuild after adding a local fallback PDF, or use `/admin/resumes` after the setup below to publish without redeploying. PDF responses allow same-origin framing; other routes retain frame protection.
- `content/*.mdx`: four original, source-backed technical articles, with publication dates staggered across 2025–2026 at the owner’s request. Research publication dates are cited separately in the text. Edit the content, title, summary, tags, author, and ISO publication date; use `draft: true` to hide a post. Drafts and future-dated posts are excluded from the index, homepage, article routes, Open Graph routes, and sitemap. Rebuild to publish scheduled posts. MDX is trusted local content: only maintainers should author it.

Articles support Markdown headings, GFM tables, fenced code, syntax highlighting, and copy buttons through the template's existing MDX components. Reading time is estimated from prose at 200 words per minute plus five seconds per non-empty code line, displayed in whole minutes with seconds omitted (minimum one minute). Article cards and detail pages use locally stored Unsplash photographs in `public/images/blog/`. Frontmatter includes `image`, `imageAlt`, `imageCredit`, and `imageSource`; source and license links appear beneath each article cover. Photographs are illustrative, not project screenshots or evidence for article metrics.

## Deploy to Vercel

1. Push this directory to your own Git repository and import it in Vercel. Select Next.js and this project directory as the root.
2. Set `NEXT_PUBLIC_SITE_URL` to your full production origin, for example `https://your-real-domain.com` (no trailing slash).
3. Use `npm run build` and deploy. Contact-form delivery requires the private settings below; the rest of the portfolio works without them.

## Contact form delivery

The contact section includes an inquiry form and a panel using the contact details from the uploaded resume. Edit email, phone, location, and availability in `src/data/resume.tsx`; edit solution, timeline, and budget choices in `src/lib/contact.ts`.

To enable sending, configure a verified sender domain in [Resend](https://resend.com/docs/api-reference/emails/send-email), then add these private values to `.env.local` locally and your hosting environment for production:

```dotenv
RESEND_API_KEY=your_private_resend_key
CONTACT_FROM_EMAIL=Lee Ming <contact@your-verified-domain.com>
CONTACT_TO_EMAIL=leeming8495@gmail.com
```

Keep the key out of source control and chat. Never prefix these variables with `NEXT_PUBLIC_`. Restart development after configuring them; rebuild and redeploy production because the homepage checks delivery configuration during rendering. Until all three are configured, sending is disabled and visitors see a direct-email link.

The server sends plain-text inquiries through Resend with the visitor's email as Reply-To. It supports one PDF, JPG, PNG, DOCX, or TXT attachment up to 3 MB, leaving room below [Vercel's 4.5 MB request limit](https://vercel.com/docs/functions/limitations). Messages and attachments are not stored locally. The route validates fields, attachment size and basic file signatures, limits the request body, rejects cross-origin requests, uses a honeypot, and applies a best-effort in-process limit of five attempts per ten minutes. That limit is not shared across server instances. Submission IDs prevent duplicate provider sends on retries.

Validation and delivery outcomes were tested with a mocked provider; no live email was sent. Confirm delivery to your inbox after configuring the real sender and credentials.

Without a configured domain the site uses noindex and a disallow-all robots policy, and emits an empty sitemap. Set the domain and replace personal placeholders before public launch. Metadata and generated Open Graph images use the central content configuration.

## Content review before launch

The career information and numerical outcomes are supplied by the portfolio owner and have not been independently verified. Verify the reported metrics and add evaluation context where available. The agent benchmark name and methodology were not supplied. Case studies explicitly use conceptual architecture and avoid confidential source, documents, or customer data. No public repository/demo is claimed unless a URL is configured. No PDFs or historical publication record are claimed. The four technical articles are new explanatory writing based on linked primary sources; worked examples are labeled and are not portfolio performance claims.

## Accessibility and interactions

Dark mode is the default; the floating dock toggle persists the theme. Navigation tracks the visible homepage section. All six sections remain reachable on small screens. Keyboard focus styles, a skip link, semantic headings, and reduced-motion overrides are included. System body typography and local display fonts avoid third-party font requests. The console layout keeps 16–18px primary text, and work history rows expand to show achievements.

Development and production builds use Next.js's supported Webpack builder because this development environment restricts Turbopack worker port binding. Dependency overrides pin patched versions of four transitive packages inherited from the template; keep these under review when upgrading Content Collections. The committed npm lockfile captures the validated dependency graph.

## Validation performed

- ESLint and TypeScript checks passed.
- Production build passed, with all four case studies statically generated.
- Dependency audit reported zero vulnerabilities at implementation time.
- Chromium checks passed at widths 320, 390, 768, 1024, and 1440: no horizontal overflow.
- Verified theme switching and persistence, active section navigation, reduced motion, all case-study pages, generated Open Graph image, no missing-PDF download links, no placeholder contact links, and draft filtering for article pages and their Open Graph routes.
- No browser runtime errors were observed. Desktop dark/light and mobile screenshots were inspected.

The unconfigured production domain produces a Next.js metadata-base warning during local build. Set `NEXT_PUBLIC_SITE_URL` before deployment as described above.

## Animation behavior

The intro uses a short staggered entrance and greeting wave. Sections reveal once as they enter the viewport. Project cards have a pointer-following spotlight, hover lift, and short diagram sequences; buttons, skills, and experience rows have small interaction effects. Decorative CSS sequences finish rather than loop indefinitely. The inference-stack graphic rotates slowly while visible, even without pointer interaction. `src/components/portfolio-motion.tsx` adds scroll effects progressively, keeping content visible without JavaScript. Reduced-motion preferences disable decorative CSS motion and cancel active scroll animations, including when the preference changes during a visit.

## Engineering-console design

The visual direction is inspired by the terminal panels, fine grid, and cyan accents at https://www.fernando-lin.dev/. Portfolio copy, career history, projects, and the abstract system-map visual are specific to this implementation. No reference-site portrait, project claims, or GitHub activity data were copied. The profile panel is a conceptual illustration. Capabilities are editable in `src/data/resume.tsx`. Project filters use the configured project technologies and preserve dedicated case-study links.

## Light theme and interactive orbital visual

Light mode uses a soft silver canvas with a faint drafting grid, elevated white cards, charcoal text, and cobalt accents; dark mode retains its navy/cyan palette. Both are defined in `src/app/console-theme.css`. The orbital visual lives in the separate “Documents in. Actions out.” section below the hero.

### Replace the profile photo

The hero currently shows `public/images/profile-placeholder.svg`. Save your portrait as `public/images/profile.jpg` (PNG and WebP also work), then update `photo` in `src/data/resume.tsx`:

```tsx
photo: {
  src: "/images/profile.jpg",
  alt: "Portrait of your name",
  position: "center 35%",
},
```

Use a portrait around 800 × 1000 pixels or larger. The URL starts with `/images/`, without `public`. Adjust `position` to control the crop—for example, `center top` keeps the top of the image visible. Replace `DATA.name` with your name to update the caption.

`src/components/orbital-system.tsx` renders an original exploded inference stack using native Canvas 2D: source-document tiles, a context lattice, and tool-output modules connected by signal paths. The visible labels are SOURCE CHUNKS, CONTEXT GRAPH, and TOOL CALLS. Hover tilts the sculpture; clicking sends a signal through the layers; mouse or touch dragging rotates it. Keyboard users can use arrow keys and Home; instructions are available to screen readers without a visible control panel. Automatic rotation completes approximately one turn every four minutes and pauses during dragging. Rendering pauses off-screen or in a hidden tab. Reduced-motion preferences disable automatic movement and signal animation while preserving deliberate keyboard and drag controls. This is a conceptual illustration, not live telemetry.

## Schedule a call

Scheduling buttons and the featured video section are disabled in this portfolio.

## GitHub activity dashboard

The homepage dashboard uses the profile URL in `DATA.github` (`src/data/resume.tsx`). It requests the five most recent years through `/api/github-activity`, which queries GitHub's official GraphQL contribution calendar. No third-party contribution service or generated activity is used.

To connect it:

1. Open GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token.
2. Name it `Portfolio activity`, choose your account as resource owner, set an expiry, and select **Public repositories**. Public read access is included; do not grant write or private-repository permissions for this dashboard. See [GitHub token setup](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens).
3. Add `GITHUB_ACTIVITY_TOKEN=your_token` to `.env.local`. Keep it private; never use a `NEXT_PUBLIC_` prefix. Restart development. Add the same variable in Vercel and redeploy for production.
4. Replace the token when it expires. The site shows an unavailable state and a profile link if configuration or GitHub fails.

Successful GitHub queries are cached for one hour. Contributions and color levels come from GitHub; counts can differ from commit counts and reflect what GitHub exposes to the configured token. Only dates, aggregate counts, contribution levels, login, and public repository count are returned to the browser. Streaks are consecutive active calendar days within the selected year. Consistency excludes future days and days before account creation. Public repositories show the present count, even for a past year. Peak-day and busiest-month ties select the earliest. No private repository names or content are requested.

The calendar supports hover, tap, arrow keys (left/right one week, up/down one day), Home, and End. On narrow screens the calendar scrolls horizontally while the statistics stack. Verification uses synthetic fixtures only in tests; no fixture data is shipped to visitors. Live verification still requires the token.

## Photo scan and background sparkles

The profile photo has a slow seven-second scan while idle. Hover fades and pauses the scan while preserving the existing tilt and highlight; leaving resumes it. Scanning pauses when the photo leaves the viewport or the tab is hidden. `src/components/profile-photo-motion.tsx` manages visibility and `src/app/console-theme.css` defines the beam.

`src/components/background-sparkles.tsx` draws a lightweight decorative canvas behind the page. Particles drift, gently shimmer, connect to nearby particles, and accelerate away from the mouse within a 145px radius. It never captures clicks or touch gestures. Rendering is capped near 30 fps, particle count at 75, and pixel density at 2x. Hidden tabs stop rendering; reduced-motion preferences show static particles and disable the scan, including when the preference changes during a visit. Light mode uses subdued cobalt particles; dark mode uses cyan, blue, and green.

## Package manager for deployment

Use npm with the committed `package-lock.json`. The original pnpm lockfile was removed because it described the old template dependencies. `vercel.json` explicitly selects `npm ci` and `npm run build`; `package.json` declares npm 10.9.4 and Node.js 22.x. Do not recreate a pnpm or Yarn lockfile unless migrating the entire project.

## Private resume administration

Visit `/admin/resumes` to sign in, choose a role, preview a PDF, and publish it without redeploying. Access is restricted server-side to GitHub **supereact** (immutable account ID `173239745`). There is no public registration. Uploads are limited to unlocked PDFs up to 3 MB; the server parses and validates them before writing. Drafts remain local to your browser until Publish. Publishing replaces that role's current PDF; it does not keep version history, so retain your originals.

### One-time setup

1. In your Vercel project, open **Storage**, create/connect a **private Blob store**, and connect it to **Production**. Vercel supplies `BLOB_READ_WRITE_TOKEN`. Do not use a public store. Keep preview/development stores separate if you do not want test publishing to replace production resumes.
2. In GitHub, open **Settings → Developer settings → OAuth Apps → New OAuth App** ([create app](https://github.com/settings/applications/new)). Set:
   - Application name: `Lee Ming Resume Admin`
   - Homepage URL: your production origin, e.g. `https://your-project.vercel.app`
   - Authorization callback URL: `https://your-project.vercel.app/api/admin/auth/callback`
3. Copy the OAuth app's Client ID and generate a Client Secret. In **Vercel → Project → Settings → Environment Variables**, add these for **Production**:
   - `GITHUB_ADMIN_CLIENT_ID`: OAuth Client ID
   - `GITHUB_ADMIN_CLIENT_SECRET`: OAuth Client Secret (**Secret**)
   - `ADMIN_SESSION_SECRET`: generate locally with `openssl rand -hex 32`, then paste the result (**Secret**)
   - `ADMIN_BASE_URL`: your exact production origin, no trailing path (**Config**)
   - `BLOB_READ_WRITE_TOKEN`: supplied by the private storage connection (**Secret**)
     Keep `NEXT_PUBLIC_SITE_URL` as the same production origin (**Config**). Never prefix secrets with `NEXT_PUBLIC_`, commit them, or send them in chat.
4. Deploy this code once after adding the variables. Open `/admin/resumes` on that production origin, sign in as `supereact`, select the role, choose a PDF, review its preview, and click **Publish**. Open “current PDF” to confirm it. Future resume uploads need no build or redeployment.

Use a separate GitHub OAuth app for local development with homepage `http://localhost:3000` and callback `http://localhost:3000/api/admin/auth/callback`. Put its credentials, a separate session secret, `ADMIN_BASE_URL=http://localhost:3000`, and preferably a separate private Blob token in ignored `.env.local`. Restart the development server after changing environment variables. OAuth callbacks must match the configured origin; do not use arbitrary preview deployment URLs with the production OAuth app.

### Delivery and security

The current portfolio modal, download button, standalone resume pages, and old `/resumes/<role>.pdf` links all use `/api/resumes/<role>`. The route streams the latest private Blob with caching disabled ([consistent private reads](https://vercel.com/changelog/vercel-blob-now-supports-consistent-reads-on-private-storage)). Published resumes are **publicly readable** through the website; only uploading is private. Until the first publish for a role, the existing file in `public/resumes/` is used. A storage outage returns an error instead of silently serving an outdated fallback. Keep the fallback PDFs in the repository for initial deployments. Editing only these local files still requires redeploying and does not override an already published Blob.

GitHub OAuth uses state and PKCE, an HTTP-only ten-minute verification cookie, and an eight-hour signed session. GitHub access tokens are used only to check identity and are not stored. Every upload checks the session, owner, origin, allowlisted role, size, and PDF validity. To invalidate all sessions, rotate `ADMIN_SESSION_SECRET` and redeploy. Blob tokens and OAuth credentials stay server-side. No database is required. Storage and delivery count toward your Vercel Blob usage.

Validation: `npm run test:resumes` checks auth rejection, OAuth identity verification, PDF validation, upload protection, publishing and fallback delivery with mocked GitHub/Blob services. It never writes to your live store.
#   m i n g - p o r t f o l i o 2  
 