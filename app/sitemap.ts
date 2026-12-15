import { getAllPosts } from "@/lib/blog";

export const dynamic = "force-static";

export default function sitemap() {
  const base = process.env.PORTFOLIO_SITE_URL?.replace(/\/+$/, "");
  if (!base) return [];
  return [
    { url: base },
    { url: `${base}/cv` },
    { url: `${base}/blog` },
    ...getAllPosts().map((post) => ({ url: `${base}/blog/${post.slug}` })),
  ];
}
