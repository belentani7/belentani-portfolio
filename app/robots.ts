export const dynamic = "force-static";

export default function robots() {
  const base = process.env.PORTFOLIO_SITE_URL?.replace(/\/+$/, "");
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    ...(base ? { sitemap: `${base}/sitemap.xml` } : {}),
  };
}
