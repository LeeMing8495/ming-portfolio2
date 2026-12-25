import { BlogList } from "@/components/blog-list";
import Link from "next/link";
export const metadata = {
  title: "Engineering Notes",
  description:
    "Practical lessons and technical explorations across full-stack development, backend systems, and applied AI.",
};
export default function Blog() {
  return (
    <main id="main" className="detail-shell">
      <Link className="text-link" href="/#blogs">
        ← Back to portfolio
      </Link>
      <div className="eyebrow">ENGINEERING NOTES</div>
      <h1>Notes from building software.</h1>
      <p className="detail-lead">
        Practical lessons and technical explorations across full-stack
        development, backend systems, and applied AI.
      </p>
      <BlogList />
    </main>
  );
}
