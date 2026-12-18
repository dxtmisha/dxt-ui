// md5:24ac11c3a4062a442d63d31a67b750b4 true
/** Manages cached and emulated API responses. @keywords api, response, cache, mock, emulator */
export declare class ApiResponse {
    /** Initializes ApiResponse with default request configuration. @keywords constructor, init, api, default */
    constructor(requestDefault: ApiDefault);
    /** Retrieves a cached response item matching the request parameters. @keywords get, cache, response, lookup, request */
    get(path: string | undefined, method: ApiMethod, request?: ApiFetch['request'], devMode?: boolean, toData?: boolean, staticOnly?: boolean): ApiResponseItem | undefined;
    /** Returns cached API responses excluding global ones. @keywords list, cache, responses, get */
    getList(): (ApiResponseItem & Record<string, unknown>)[];
    /** Sets developer mode state. @keywords devMode, developer, mode, config */
    setDevMode(devMode: boolean): this;
    /** Adds one or more response items to the cache. @keywords add, cache, response, mock */
    add(response: ApiResponseItem | ApiResponseItem[]): this;
    /** Removes cached response items by reference in developer mode. @keywords remove, delete, cache, response, devMode */
    remove(response: ApiResponseItem | ApiResponseItem[]): this;
    /** Executes an asynchronous response emulator if available. @keywords emulator, mock, async, response, fetch */
    emulator<T = unknown>(apiFetch: ApiFetch): Promise<T | undefined>;
    /** Returns a static emulated response synchronously, leaving factories for emulator(). @keywords emulator, sync, static, mock, response */
    emulatorAsync<T = unknown>(apiFetch: ApiFetch): T | undefined;
}