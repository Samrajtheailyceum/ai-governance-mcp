/**
 * Retry with exponential backoff and jitter
 */
export async function withRetry(fn, options = {}) {
  const { maxRetries = 3, baseDelay = 1000, maxDelay = 10000, retryOn } = options;

  let lastError;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (attempt === maxRetries) break;
      if (retryOn && !retryOn(err)) break;

      const delay = Math.min(
        baseDelay * Math.pow(2, attempt) + Math.random() * 500,
        maxDelay
      );
      console.error(`[retry] attempt ${attempt + 1}/${maxRetries} failed: ${err.message}. Retrying in ${Math.round(delay)}ms`);
      await new Promise((r) => setTimeout(r, delay));
    }
  }
  throw lastError;
}

/** Check if an axios error is retryable (network/5xx) */
export function isRetryable(err) {
  if (err.code === "ECONNRESET" || err.code === "ECONNABORTED" || err.code === "ETIMEDOUT") return true;
  if (err.response && err.response.status >= 500) return true;
  return false;
}
