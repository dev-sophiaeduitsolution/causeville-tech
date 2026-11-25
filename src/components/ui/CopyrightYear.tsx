import { cacheLife } from "next/cache";

/**
 * The current year, for the footer copyright line.
 *
 * Next.js 16's Cache Components treat `new Date()` during prerender as an
 * unstable value and refuse to bake it into a static page. That is right, since
 * a hard-coded year would silently go stale.
 *
 * Marking this scope `"use cache"` with a daily lifetime keeps the page fully
 * static (no request-time rendering, so no cost to TTFB or LCP) while letting
 * the value refresh in the background. The year rolls over within a day of 1
 * January without a redeploy.
 */
export async function CopyrightYear() {
  "use cache";
  cacheLife("days");

  return <>{new Date().getFullYear()}</>;
}
