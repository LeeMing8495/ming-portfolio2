import { ImageResponse } from "next/og";
import { publishedPosts } from "@/lib/posts";
import { notFound } from "next/navigation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = publishedPosts.find((p) => p._meta.path === slug);
  if (!post) notFound();
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        background: "#080D19",
        color: "#f1f5f9",
        width: "100%",
        height: "100%",
        padding: 80,
        fontSize: 64,
        alignItems: "center",
      }}
    >
      {post.title}
    </div>,
    size,
  );
}
