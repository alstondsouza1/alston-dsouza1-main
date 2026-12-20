// Shared by metadata, sitemap, robots, and structured data.
// Production should explicitly set this to the approved canonical origin.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://alstondsouza.vercel.app"
).replace(/\/+$/, "");
