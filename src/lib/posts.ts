import { allPosts } from "content-collections";
export const publishedPosts = allPosts
  .filter(
    (post) =>
      !post.draft &&
      post.content.trim().length > 0 &&
      new Date(post.publishedAt).getTime() <= Date.now(),
  )   
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
