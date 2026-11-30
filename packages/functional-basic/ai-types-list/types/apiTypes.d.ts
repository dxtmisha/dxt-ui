// md5:536723c70bb5125d0d6812d8579f3bbf true
export declare enum ApiMethodItem {
    delete = "DELETE",
    get = "GET",
    post = "POST",
    put = "PUT",
    patch = "PATCH"
}
export type ApiCacheItem<T = any> = {
    value: T;
    age?: number;
    cacheAge: number;
};
export type ApiCacheList = Record<string, ApiCacheItem>;
/** API client configuration options. @keywords api, config, options */
export type ApiConfig = {
    urlRoot?: string;
    origin?: string;
    headers?: ApiHeadersValue;
    requestDefault?: ApiDefaultValue;
    preparation?: (apiFetch: ApiFetch) => Promise<void>;
    end?: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>;
    timeout?: number;
    devMode?: boolean;
    wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>;
};
export type ApiData<T = any> = T extends any[] ? T : ApiDataItem<T>;
export type ApiDataValidation = {
    status?: ApiStatusType;
    code?: string | number;
    message?: string;
    error?: {
        code?: string | number;
        message?: string;
    };
};
export type ApiDataItem<T = any> = T & ApiDataValidation & {
    data?: T;
    success?: boolean;
    statusObject?: ApiStatusItem;
    errorObject?: ApiErrorItem;
};
export type ApiHeadersValue = Record<string, string> | (() => Record<string, string>);
export type ApiDefaultValue = Record<string, any> | (() => Record<string, any>);
/** Request parameters and fetch execution options. @keywords fetch, request, options, api */
export type ApiFetch = {
    api?: boolean;
    path?: string;
    pathFull?: string;
    method?: ApiMethod;
    request?: FormData | Record<string, any> | string;
    auth?: boolean;
    headers?: Record<string, string> | null;
    type?: string;
    toData?: boolean;
    global?: boolean;
    devMode?: boolean;
    hideError?: boolean;
    hideLoading?: boolean;
    retry?: number;
    retryDelay?: number;
    queryReturn?: (query: Response) => Promise<any | ApiDataValidation>;
    globalPreparation?: boolean;
    globalEnd?: boolean;
    init?: RequestInit;
    initError?: boolean;
    timeout?: number;
    controller?: AbortController;
    cache?: number;
    enableClientCache?: boolean;
    cacheId?: number | string;
    endResetLimit?: number;
    wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>;
};
export type ApiHydrationItem = {
    path: string;
    method: ApiMethod;
    request?: ApiFetch['request'];
    toData?: boolean;
    response: any;
};
export type ApiHydrationList = ApiHydrationItem[];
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
export type ApiPreparationEnd = {
    reset?: boolean;
    data?: any;
};
export declare const API_RESPONSE_EMULATOR_DEFAULT = "default";
export declare const API_RESPONSE_EMULATOR_WINDOW_KEY = "__apiResponseEmulator";
export type ApiResponseEmulatorResponses = Record<string, ApiResponseItem['response']> & {
    [API_RESPONSE_EMULATOR_DEFAULT]?: ApiResponseItem['response'];
};
export type ApiResponseEmulatorActiveMap = Record<string, string | undefined>;
export type ApiResponseEmulatorInfo = {
    id: string;
    description?: string;
    path: string;
    method: ApiMethod;
    activeCode: string;
    codes: string[];
};
export type ApiResponseEmulatorItem = {
    id: string;
    description?: string;
    emulator: Omit<ApiResponseItem, 'response'>;
    responses: ApiResponseEmulatorResponses;
};
export type ApiResponseEmulatorStorageItem = Omit<ApiResponseEmulatorItem, 'emulator'> & {
    emulator: ApiResponseItem;
};
export type ApiResponseEmulatorList = ApiResponseEmulatorItem[];
/** Window control interface for managing API mock emulators. @keywords emulator, mock, window */
export type ApiResponseEmulatorWindow = {
    getInfo: (id: string) => ApiResponseEmulatorInfo | undefined;
    getInfoList: () => ApiResponseEmulatorInfo[];
    setResponse: (id: string, code?: string) => boolean;
    setResponses: (responses: ApiResponseEmulatorActiveMap) => boolean;
    addResponse: (id: string, code: string, response: ApiResponseItem['response']) => boolean;
    addResponses: (id: string, responses: ApiResponseEmulatorResponses) => boolean;
    resetActive: () => void;
};
/** Mock API response descriptor. @keywords mock, emulator, response */
export type ApiResponseItem = {
    path: string | RegExp;
    method: ApiMethod;
    request?: ApiFetch['request'] | '*any';
    toData?: boolean;
    response: any | ((request?: ApiFetch['request']) => any);
    disable?: any;
    isForGlobal?: boolean;
    lag?: boolean | number;
};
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