// md5:7abbf66f6fcd40b0af2ab6925f7279d8 true
/** Obsolete class for managing a single cached value with dependency tracking. @warning Deprecated; avoid using @keywords cache, memoize, dependency-tracking, invalidation */
export declare class CacheItem<T = unknown> {
    /** Creates a CacheItem with a value computation callback. @keywords init, factory, constructor */
    constructor(callback: () => T);
    /** Returns the cached value, recomputing if dependencies in comparison changed. @keywords cache, memoize, get, recompute, dependencies */
    getCache(comparison?: unknown[]): T;
    /** Asynchronously returns the cached value, deduplicating active computations with matching dependencies; only the latest updates cache and failures can be retried. @keywords async, cache, promise, deduplicate, memoize */
    getCacheAsync(comparison?: unknown[]): Promise<T>;
    /** Returns the cached value preceding the last successful update, or undefined. @keywords previous, old, history, cache */
    getCacheOld(): T | undefined;
    /** Updates the value factory for subsequent computations without invalidating the cache. @keywords callback, factory, update, setter */
    setCallback(callback: () => T): this;
}