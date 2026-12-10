function resolveSiteUrl() {
  const configured = process.env.SITE_URL?.trim();
  if (!configured) return null;

  try {
    const url = new URL(configured);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return new URL(url.origin);
  } catch {
    return null;
  }
}

export const siteUrl = resolveSiteUrl();

export function canonicalUrl(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return siteUrl ? new URL(normalizedPath, siteUrl).toString() : normalizedPath;
}
