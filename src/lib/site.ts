const DEFAULT_SITE_URL = "https://menna-baligh-portfolio.vercel.app";

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured) {
    return DEFAULT_SITE_URL;
  }
  return configured.endsWith("/") ? configured.slice(0, -1) : configured;
}
