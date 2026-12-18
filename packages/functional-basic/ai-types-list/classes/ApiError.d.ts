// md5:7ed381237bd6c8b1bc34c9057dae4d96 true
/** Manages API error storage and wraps raw responses into structured error items. @keywords api, error, storage, response */
export declare class ApiError {
    /** Matches a Fetch response against stored criteria to create a structured error item. @keywords error, item, match, response */
    static getItem(method: ApiMethodItem, response: Response): Promise<ApiErrorItem>;
    /** Retrieves the API error storage instance for the current context. @keywords error, storage, context, instance */
    static getStorage(): ApiErrorStorage;
    /** Registers one or more error items in storage, optionally scoped by URL and HTTP method. @keywords add, register, error, storage, url, method */
    static add(item: Partial<ApiErrorStorageItem> | Partial<ApiErrorStorageItem>[], url?: string | RegExp, method?: ApiMethodItem): void;
}