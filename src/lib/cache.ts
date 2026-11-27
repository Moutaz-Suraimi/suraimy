/**
 * SURIIX Client-side Performance Caching Service
 *
 * Provides:
 * - High-speed in-memory LRU/TTL caching
 * - Optional localStorage / sessionStorage sync with automatic TTL expiry
 * - Promise deduplication (prevents concurrent identical fetches)
 * - Safe error handling in private/sandbox browser windows
 */

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

class CacheManager {
  private memCache = new Map<string, CacheEntry<unknown>>();
  private inFlight = new Map<string, Promise<unknown>>();
  private storagePrefix = "suriix_cache_";

  /**
   * Set a cache entry in memory and optionally in localStorage
   * @param key Unique key
   * @param value Serializable data
   * @param ttlMs Time-to-live in milliseconds (defaults to 5 minutes)
   * @param persist Whether to persist to localStorage
   */
  set<T>(key: string, value: T, ttlMs: number = 5 * 60 * 1000, persist: boolean = false): void {
    const expiresAt = Date.now() + ttlMs;
    const entry: CacheEntry<T> = { value, expiresAt };

    this.memCache.set(key, entry as CacheEntry<unknown>);

    if (persist && typeof window !== "undefined") {
      try {
        localStorage.setItem(this.storagePrefix + key, JSON.stringify(entry));
      } catch {
        // Storage quota exceeded or disabled in incognito
      }
    }
  }

  /**
   * Get an entry if it exists and has not expired
   */
  get<T>(key: string): T | null {
    const now = Date.now();

    // 1. Check memory cache first (instant)
    const memEntry = this.memCache.get(key) as CacheEntry<T> | undefined;
    if (memEntry) {
      if (memEntry.expiresAt > now) {
        return memEntry.value;
      }
      this.memCache.delete(key);
    }

    // 2. Check localStorage fallback
    if (typeof window !== "undefined") {
      try {
        const item = localStorage.getItem(this.storagePrefix + key);
        if (item) {
          const parsed = JSON.parse(item) as CacheEntry<T>;
          if (parsed && parsed.expiresAt > now) {
            // Restore to memory for subsequent instant lookups
            this.memCache.set(key, parsed as CacheEntry<unknown>);
            return parsed.value;
          }
          localStorage.removeItem(this.storagePrefix + key);
        }
      } catch {
        // Ignored
      }
    }

    return null;
  }

  /**
   * Deduplicated fetcher: returns cached result or executes async fetcher,
   * collapsing simultaneous concurrent calls into a single in-flight promise.
   */
  async getOrSet<T>(
    key: string,
    fetcher: () => Promise<T>,
    ttlMs: number = 5 * 60 * 1000,
    persist: boolean = false
  ): Promise<T> {
    const cached = this.get<T>(key);
    if (cached !== null) {
      return cached;
    }

    // Deduplicate in-flight fetch
    if (this.inFlight.has(key)) {
      return this.inFlight.get(key) as Promise<T>;
    }

    const promise = (async () => {
      try {
        const result = await fetcher();
        this.set(key, result, ttlMs, persist);
        return result;
      } finally {
        this.inFlight.delete(key);
      }
    })();

    this.inFlight.set(key, promise);
    return promise;
  }

  /**
   * Remove a specific key from cache
   */
  remove(key: string): void {
    this.memCache.delete(key);
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem(this.storagePrefix + key);
      } catch {
        // Ignored
      }
    }
  }

  /**
   * Clear all or prefixed cache entries
   */
  clear(prefix?: string): void {
    if (!prefix) {
      this.memCache.clear();
      if (typeof window !== "undefined") {
        try {
          const keysToRemove: string[] = [];
          for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (k && k.startsWith(this.storagePrefix)) {
              keysToRemove.push(k);
            }
          }
          keysToRemove.forEach((k) => localStorage.removeItem(k));
        } catch {
          // Ignored
        }
      }
    } else {
      for (const k of this.memCache.keys()) {
        if (k.startsWith(prefix)) this.memCache.delete(k);
      }
      if (typeof window !== "undefined") {
        try {
          const target = this.storagePrefix + prefix;
          const keysToRemove: string[] = [];
          for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (k && k.startsWith(target)) {
              keysToRemove.push(k);
            }
          }
          keysToRemove.forEach((k) => localStorage.removeItem(k));
        } catch {
          // Ignored
        }
      }
    }
  }
}

export const appCache = new CacheManager();
