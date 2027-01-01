// md5:6705968d2adce99d0bcd02b23a6e7746 true
/** Options controlling external script loading. @keywords video script load options timeout ready */
export interface VideoScriptLoadOptions {
    /** Predicate checking whether the global SDK API is already available. @keywords ready check predicate sdk api */
    checkReady?: () => boolean;
    /** Timeout in milliseconds before rejecting. @keywords timeout ms reject */
    timeoutMs?: number;
}
/**
 * Deduplicating browser-only loader for third-party video player SDK scripts; rejects via `ErrorCenterThrow` in SSR / non-DOM environments. @keywords video script loader sdk dedupe ssr browser */
export declare class VideoScriptLoader {
    /** Checks whether the script URL has finished loading successfully. @keywords isLoaded script status check */
    static isLoaded(scriptUrl: string): boolean;
    /** Clears cached script loading promises and loaded URLs (useful for tests or retries). @keywords reset clear cache retry */
    static reset(): void;
    /** Loads an external script once and returns a shared promise for concurrent callers; evicts the cache entry on failure or timeout so subsequent calls can retry. @keywords load script promise cache evict retry */
    static load(scriptUrl: string, options?: VideoScriptLoadOptions): Promise<void>;
}