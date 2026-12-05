/**
 * Input validation and sanitization
 */

const PRIVATE_IP_RANGES = [
  /^127\./, /^10\./, /^172\.(1[6-9]|2\d|3[01])\./, /^192\.168\./,
  /^0\./, /^169\.254\./, /^fc00:/, /^fe80:/, /^::1$/, /^localhost$/i,
];

/** Sanitize a search query: trim, collapse whitespace, limit length, strip HTML */
export function sanitizeQuery(str) {
  if (!str || typeof str !== "string") return "";
  return str
    .replace(/<[^>]*>/g, "")           // strip HTML tags
    .replace(/[<>"'`;]/g, "")          // strip dangerous chars
    .replace(/\s+/g, " ")              // collapse whitespace
    .trim()
    .slice(0, 500);                    // limit length
}

/** Validate and sanitize a URL. Returns null if invalid or blocked. */
export function sanitizeUrl(str) {
  if (!str || typeof str !== "string") return null;
  try {
    const url = new URL(str.trim());
    if (!["http:", "https:"].includes(url.protocol)) return null;
    // Block private/internal IPs (SSRF protection)
    if (PRIVATE_IP_RANGES.some((re) => re.test(url.hostname))) return null;
    return url.href;
  } catch {
    return null;
  }
}

/** Clamp an integer within bounds */
export function clampInt(val, min, max) {
  const n = Math.round(Number(val) || min);
  return Math.max(min, Math.min(max, n));
}
