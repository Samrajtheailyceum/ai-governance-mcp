/**
 * Simple token bucket rate limiter for SSE mode
 */
export class RateLimiter {
  constructor({ tokensPerInterval = 60, interval = 60000 } = {}) {
    this.tokensPerInterval = tokensPerInterval;
    this.interval = interval;
    this.buckets = new Map();
  }

  _getBucket(key) {
    let bucket = this.buckets.get(key);
    if (!bucket) {
      bucket = { tokens: this.tokensPerInterval, lastRefill: Date.now() };
      this.buckets.set(key, bucket);
    }
    // Refill tokens
    const now = Date.now();
    const elapsed = now - bucket.lastRefill;
    const refill = Math.floor((elapsed / this.interval) * this.tokensPerInterval);
    if (refill > 0) {
      bucket.tokens = Math.min(this.tokensPerInterval, bucket.tokens + refill);
      bucket.lastRefill = now;
    }
    return bucket;
  }

  consume(key) {
    const bucket = this._getBucket(key);
    if (bucket.tokens > 0) {
      bucket.tokens--;
      return true;
    }
    return false;
  }

  middleware() {
    return (req, res, next) => {
      const key = req.query.sessionId || req.ip;
      if (!this.consume(key)) {
        res.status(429).json({ error: "Rate limit exceeded. Try again later." });
        return;
      }
      next();
    };
  }
}
