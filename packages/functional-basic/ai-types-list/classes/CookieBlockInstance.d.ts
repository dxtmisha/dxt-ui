// md5:7b1c46a226174c1a76c602fe7e26118d true
/** Manages cookie access and blocking status per instance. @keywords cookie, block, status, instance */
export declare class CookieBlockInstance {
    /** Returns the current cookie blocking status. @keywords cookie, block, status, get */
    get(): boolean;
    /** Updates the cookie blocking status. @keywords cookie, block, status, set, update */
    set(value?: boolean): void;
}