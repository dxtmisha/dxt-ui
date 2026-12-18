// md5:2b47e0d6502783dc5027d22a1d63154c true
/** Global cache for user-independent, public/shared API responses. @keywords api cache, global cache, shared responses */
export declare class ApiCache {
    /** Retrieves cached data by key, or undefined if not found. @keywords cache get, read, retrieve */
    static get<T = unknown>(key: string): Promise<T | undefined>;
    /** Stores data in cache by key with optional TTL in seconds. @keywords cache set, store, ttl, age */
    static set<T = unknown>(key: string, value: T, age?: number): Promise<void>;
    /** Retrieves cached data using fetch options, or undefined if not found. @keywords cache get, fetch options */
    static getByFetch<T = unknown>(fetch: ApiFetch): Promise<T | undefined>;
    /** Stores data in cache using fetch options. @keywords cache set, fetch options */
    static setByFetch<T>(fetch: ApiFetch, value: T): Promise<void>;
    /** Removes cached data by key. @keywords cache remove, delete, invalidate */
    static remove(key: string): Promise<void>;
    /** Clears all in-memory cache items and resets storage listeners. @keywords cache reset, clear, memory */
    static reset(): void;
    /** Initializes persistent storage listeners and optional stale-cache cleanup request threshold. @keywords cache init, storage listeners, cleanup */
    static init(getListener: (key: string) => Promise<ApiCacheItem | undefined>, setListener: (key: string, value: ApiCacheItem) => Promise<boolean>, removeListener: (key: string) => Promise<boolean>, cacheStepAgeClearOld?: number): void;
}