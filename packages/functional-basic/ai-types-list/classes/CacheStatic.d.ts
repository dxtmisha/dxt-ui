// md5:d24335d589ddbd5a30960dd26e0a9ef1 true
/** Obsolete static cache facade storing a Cache instance in the active ServerStorage context. @warning Deprecated and should not be used @keywords cache, static, facade, server storage, deprecated */
export declare class CacheStatic {
    /** Returns cached value for key, or executes callback and stores result. @keywords cache, get, memoize, sync, invalidation */
    static get<T>(name: string, callback: () => T, comparison?: unknown[]): T;
    /** Asynchronously returns cached value for key, or executes callback and stores result. @keywords cache, getAsync, async, promise, memoize, invalidation */
    static getAsync<T>(name: string, callback: () => T, comparison?: unknown[]): Promise<T>;
}