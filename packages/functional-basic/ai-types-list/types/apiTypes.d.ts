// md5:7ca4f86620653264af2b5c1dec5ca369 true
export declare enum ApiMethodItem {
    delete = "DELETE",
    get = "GET",
    post = "POST",
    put = "PUT",
    patch = "PATCH"
}
/** Cached API response entry @keywords cache, ttl */
export type ApiCacheItem<T = any> = {
    value: T;
    /** Current cache age in seconds */
    age?: number;
    /** Cache lifetime (TTL) in seconds */
    cacheAge: number;
};
export type ApiCacheList = Record<string, ApiCacheItem>;
/** Global API client configuration @keywords config, hooks, headers, timeout */
export type ApiConfig = {
    /** Base URL for API requests */
    urlRoot?: string;
    /** Base origin (protocol and domain) */
    origin?: string;
    /** Default request headers */
    headers?: ApiHeadersValue;
    /** Default request payload */
    requestDefault?: ApiDefaultValue;
    /** Hook invoked before sending a request */
    preparation?: (apiFetch: ApiFetch) => Promise<void>;
    /** Hook invoked after receiving a response */
    end?: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>;
    /** Request timeout in milliseconds */
    timeout?: number;
    /** Enable development logging */
    devMode?: boolean;
    /** Request execution wrapper */
    wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>;
};
export type ApiData<T = any> = T extends any[] ? T : ApiDataItem<T>;
/** API response validation metadata @keywords validation, error, status */
export type ApiDataValidation = {
    status?: ApiStatusType;
    code?: string | number;
    message?: string;
    error?: {
        code?: string | number;
        message?: string;
    };
};
/** Normalized API response payload wrapper @keywords response, data, status, error */
export type ApiDataItem<T = any> = T & ApiDataValidation & {
    data?: T;
    success?: boolean;
    statusObject?: ApiStatusItem;
    errorObject?: ApiErrorItem;
};
export type ApiHeadersValue = Record<string, string> | (() => Record<string, string>);
export type ApiDefaultValue = Record<string, any> | (() => Record<string, any>);
/** Options for executing an API request @keywords fetch, request, cache, retry, headers */
export type ApiFetch = {
    /** Prepend base API URL */
    api?: boolean;
    /** Endpoint path relative to base URL */
    path?: string;
    /** Full URL overriding api and path */
    pathFull?: string;
    method?: ApiMethod;
    /** Request body or query parameters */
    request?: FormData | Record<string, any> | string;
    /** Include authentication headers */
    auth?: boolean;
    /** Custom headers (null disables headers) */
    headers?: Record<string, string> | null;
    /** Content-Type header value */
    type?: string;
    /** Unwrap the 'data' field from response */
    toData?: boolean;
    /** Use global response cache */
    global?: boolean;
    /** Enable development logging */
    devMode?: boolean;
    /** Suppress error logging */
    hideError?: boolean;
    /** Suppress loading indicator */
    hideLoading?: boolean;
    /** Number of retry attempts */
    retry?: number;
    /** Delay between retries in milliseconds */
    retryDelay?: number;
    /** Custom response parser */
    queryReturn?: (query: Response) => Promise<any | ApiDataValidation>;
    /** Run global preparation hooks */
    globalPreparation?: boolean;
    /** Run global end hooks */
    globalEnd?: boolean;
    /** Additional fetch() RequestInit options */
    init?: RequestInit;
    initError?: boolean;
    /** Request timeout in milliseconds */
    timeout?: number;
    /** AbortController to cancel the request */
    controller?: AbortController;
    /** Global cache TTL in seconds (public user-independent requests only) */
    cache?: number;
    /** Enable global response caching in the browser */
    enableClientCache?: boolean;
    /** Custom identifier to segment global cache keys */
    cacheId?: number | string;
    /** Maximum retry limit for end hook resets */
    endResetLimit?: number;
    /** Request execution wrapper */
    wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>;
};
/** SSR/hydration mock response entry @keywords hydration, ssr, mock */
export type ApiHydrationItem = {
    path: string;
    method: ApiMethod;
    /** Expected payload or '*any' wildcard */
    request?: ApiFetch['request'];
    toData?: boolean;
    response: any;
};
export type ApiHydrationList = ApiHydrationItem[];
/** Rule for matching and handling API errors @keywords error, storage, validation */
export type ApiErrorStorageItem = Record<string, any> & {
    url: string | RegExp;
    method: ApiMethodItem;
    code?: string | number;
    status?: number;
    validation?: (response: Response) => boolean;
    message?: string | ((response?: Response) => string);
};
export type ApiErrorStorageList = ApiErrorStorageItem[];
export type ApiMethod = string | ApiMethodItem;
/** Result returned by global end hooks @keywords hook, reset */
export type ApiPreparationEnd = {
    /** Triggers request retry/reset when true */
    reset?: boolean;
    data?: any;
};
/** Default response key for API response emulators @keywords emulator, mock, default */
export declare const API_RESPONSE_EMULATOR_DEFAULT = "default";
/** Global window property key for API response emulator controls @keywords emulator, window */
export declare const API_RESPONSE_EMULATOR_WINDOW_KEY = "__apiResponseEmulator";
/** Named mock responses map for an API emulator @keywords emulator, mock, responses */
export type ApiResponseEmulatorResponses = Record<string, ApiResponseItem['response']> & {
    /** Fallback response when no active code is selected */
    [API_RESPONSE_EMULATOR_DEFAULT]?: ApiResponseItem['response'];
};
/** Active response codes mapped by emulator ID (undefined resets to default) @keywords emulator, state */
export type ApiResponseEmulatorActiveMap = Record<string, string | undefined>;
/** Serializable summary of a registered API response emulator @keywords emulator, info */
export type ApiResponseEmulatorInfo = {
    id: string;
    name?: string;
    description?: string;
    /** Path string or serialized RegExp */
    path: string;
    method: ApiMethod;
    activeCode: string;
    codes: string[];
};
/** Configuration for an API response emulator @keywords emulator, config, mock */
export type ApiResponseEmulatorItem = {
    id: string;
    name?: string;
    description?: string;
    emulator: Omit<ApiResponseItem, 'response'>;
    responses: ApiResponseEmulatorResponses;
};
/** Stored API response emulator paired with its registered ApiResponseItem @keywords emulator, storage */
export type ApiResponseEmulatorStorageItem = Omit<ApiResponseEmulatorItem, 'emulator'> & {
    emulator: ApiResponseItem;
};
export type ApiResponseEmulatorList = ApiResponseEmulatorItem[];
/** Browser window controller for managing API response emulators @keywords emulator, window, debug */
export type ApiResponseEmulatorWindow = {
    /** Get summary of a registered emulator by ID */
    getInfo: (id: string) => ApiResponseEmulatorInfo | undefined;
    /** Get summaries of all registered emulators */
    getInfoList: () => ApiResponseEmulatorInfo[];
    /** Set active response code for an emulator */
    setResponse: (id: string, code?: string) => boolean;
    /** Set active response codes for multiple emulators */
    setResponses: (responses: ApiResponseEmulatorActiveMap) => boolean;
    /** Add and activate a named response for an emulator */
    addResponse: (id: string, code: string, response: ApiResponseItem['response']) => boolean;
    /** Add or override multiple named responses for an emulator */
    addResponses: (id: string, responses: ApiResponseEmulatorResponses) => boolean;
    /** Reset all active response code overrides */
    resetActive: () => void;
};
/** Mock API response descriptor @keywords mock, response, lag */
export type ApiResponseItem = {
    path: string | RegExp;
    method: ApiMethod;
    /** Expected payload or '*any' wildcard */
    request?: ApiFetch['request'] | '*any';
    toData?: boolean;
    /** Static response or factory function */
    response: any | ((request?: ApiFetch['request']) => any);
    disable?: any;
    isForGlobal?: boolean;
    /** Simulated network delay (true for random, number for fixed ms) */
    lag?: boolean | number;
};
/** Reactive API request status state @keywords status, error, response */
export type ApiStatusItem = {
    status?: number;
    statusText?: string;
    error?: string;
    lastResponse?: any;
    lastStatus?: ApiStatusType;
    lastCode?: string;
    lastMessage?: string;
};
export type ApiStatusType = 'success' | 'error' | 'warning' | 'info';