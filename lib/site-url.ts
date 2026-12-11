export const DEFAULT_SITE_URL = "https://accalabs.vercel.app";

/** Prefer the configured public origin, then the incoming request host. */
export function resolveSiteUrl(origin?: string): string {
  return (process.env.SITE_URL || origin || DEFAULT_SITE_URL).replace(/\/+$/, "");
}
