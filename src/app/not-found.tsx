import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="detail-shell">
      <div className="eyebrow">404 / NOT FOUND</div>
      <h1>This page isn’t here.</h1>
      <p className="detail-lead">
        The page may have moved, or it is not published yet.
      </p>
      <Link className="button-primary" href="/">
        Back to portfolio →
      </Link>
    </main>
  );
}
