/**
 * LRU Cache with configurable TTL and max size
 */
export class LRUCache {
  constructor({ maxSize = 500, defaultTTL = 30 * 60 * 1000 } = {}) {
    this.maxSize = maxSize;
    this.defaultTTL = defaultTTL;
    this.map = new Map();
    this.stats = { hits: 0, misses: 0, evictions: 0 };
  }

  get(key) {
    const entry = this.map.get(key);
    if (!entry) {
      this.stats.misses++;
      return null;
    }
    if (Date.now() > entry.expiresAt) {
      this.map.delete(key);
      this.stats.misses++;
      return null;
    }
    // Move to end (most recently used)
    this.map.delete(key);
    this.map.set(key, entry);
    this.stats.hits++;
    return entry.data;
  }

  set(key, data, ttl) {
    if (this.map.has(key)) this.map.delete(key);
    while (this.map.size >= this.maxSize) {
      const oldest = this.map.keys().next().value;
      this.map.delete(oldest);
      this.stats.evictions++;
    }
    this.map.set(key, {
      data,
      expiresAt: Date.now() + (ttl || this.defaultTTL),
    });
  }

  has(key) {
    const entry = this.map.get(key);
    if (!entry) return false;
    if (Date.now() > entry.expiresAt) {
      this.map.delete(key);
      return false;
    }
    return true;
  }

  clear() {
    this.map.clear();
  }

  get size() {
    return this.map.size;
  }

  getStats() {
    return { ...this.stats, size: this.map.size, maxSize: this.maxSize };
  }
}
