// URL checks shared by the website color extractor page and its /api/site-source fetcher.
// Only public http(s) sites on the default ports: no IP literals, no single-label or
// intranet host names, no credentials in the URL.

const PRIVATE_SUFFIXES = /\.(local|localhost|internal|intranet|lan|home|corp|test|invalid|example|onion)$/;

export function isPublicHttpUrl(url: URL): boolean {
  if (url.protocol !== "https:" && url.protocol !== "http:") return false;
  if (url.username || url.password) return false;
  if (url.port && url.port !== "80" && url.port !== "443") return false;

  const host = url.hostname.toLowerCase().replace(/\.$/, "");
  if (!host.includes(".")) return false;
  if (host.startsWith("[") || host.includes(":")) return false; // IPv6 literal
  if (/^\d+(\.\d+){3}$/.test(host)) return false; // IPv4 literal (URL normalizes 0x7f.1 and friends to this form)
  if (PRIVATE_SUFFIXES.test(host)) return false;
  return true;
}

/** Turns what a visitor typed ("stripe.com", "https://stripe.com/pricing") into a checked URL, or null. */
export function normalizeSiteUrl(input: string): URL | null {
  let value = input.trim();
  if (!value || /\s/.test(value)) return null;
  if (!/^[a-z][a-z\d+.-]*:\/\//i.test(value)) value = `https://${value.replace(/^\/+/, "")}`;

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  url.hash = "";
  return isPublicHttpUrl(url) ? url : null;
}
