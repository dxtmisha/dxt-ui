// md5:fce5cb5b791febd47a61b3b5ec283466 true
/** Centralized storage for matching and transforming API error states by status, JSON error code, method, and URL. @keywords api, error, storage, criteria, matching */
export declare class ApiErrorStorage {
    /** Adds one or more error items to storage with optional URL pattern and HTTP method filters. @keywords add, register, error, item, url, method */
    add(item: Partial<ApiErrorStorageItem> | Partial<ApiErrorStorageItem>[], url?: string | RegExp, method?: ApiMethodItem): this;
    /** Finds a matching error item in storage by analyzing the HTTP method and fetch response. @keywords find, match, lookup, error, response */
    find(method: ApiMethodItem, response: Response): Promise<ApiErrorStorageItem>;
}