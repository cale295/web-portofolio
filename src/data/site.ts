/**
 * Canonical site URL. Set NEXT_PUBLIC_SITE_URL in your hosting environment
 * (for example in the Vercel project settings) once the final domain is known.
 * Until then it falls back to the Vercel production URL, or a placeholder.
 */
export const siteUrl: string = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://your-domain.example")
).replace(/\/$/, "");

export const siteTitle = "Muhammad Vargas Cahyahdi | Software Engineer Portfolio";

export const siteDescription =
  "Personal portfolio of Muhammad Vargas Cahyahdi, a Software Engineering student with experience in frontend development, web and mobile development, and software testing.";
