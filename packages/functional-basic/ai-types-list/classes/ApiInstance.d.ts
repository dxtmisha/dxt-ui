// md5:6723e4c40a08a4bee4dd85e3621e0c54 true
/** Configuration options for ApiInstance @keywords api, options, config */
export type ApiInstanceOptions = {
    /** Custom headers handler class */
    headersClass?: typeof ApiHeaders;
    /** Custom default request parameters class */
    requestDefaultClass?: typeof ApiDefault;
    /** Custom status handler class */
    statusClass?: typeof ApiStatus;
    /** Custom response handler class */
    responseClass?: typeof ApiResponse;
    /** Custom request preparation handler class */
    preparationClass?: typeof ApiPreparation;
    /** Loading state handler instance */
    loadingClass?: LoadingInstance;
    /** Error center handler instance */
    errorCenterClass?: ErrorCenterInstance;
    /** Custom hydration handler class */
    hydrationClass?: typeof ApiHydration;
    /** Request execution wrapper function */
    wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>;
};
/** Core HTTP client for managing Fetch API requests, headers, hydration, and lifecycle hooks @keywords api, http, fetch, client, request */
export declare class ApiInstance {
    /** Initializes ApiInstance with optional base URL and configuration @keywords constructor, init */
    constructor(url?: string, options?: ApiInstanceOptions);
    /** Checks whether the runtime server is running on localhost @keywords localhost, server, dev */
    isLocalhost(): boolean;
    /** Builds serialized JSON or FormData body for non-GET requests @keywords body, payload, formdata, json */
    getBody(request?: ApiFetch['request'], method?: ApiMethod): string | FormData | undefined;
    /** Builds URL query string for GET requests @keywords query, querystring, get, params */
    getBodyForGet(request: ApiFetch['request'], path?: string, method?: ApiMethod): string;
    /** Returns the hydration handler instance @keywords hydration, ssr */
    getHydration(): ApiHydration;
    /** Generates HTML script string with serialized hydration data for the client @keywords hydration, script, ssr */
    getHydrationScript(): string;
    /** Returns base origin URL combined with the API path @keywords origin, baseurl, url */
    getOrigin(): string;
    /** Returns the response handler instance @keywords response, handler */
    getResponse(): ApiResponse;
    /** Returns the status handler for the last executed request @keywords status, response */
    getStatus(): ApiStatus;
    /** Resolves full request URL, optionally prepending base API URL @keywords url, path, resolve */
    getUrl(path: string, api?: boolean): string;
    /** Sets post-request callback hook @keywords hook, end, after, callback */
    setEnd(callback: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>): this;
    /** Sets default request headers @keywords headers, default */
    setHeaders(headers: ApiHeadersValue): this;
    /** Sets protocol and domain origin for the base URL @keywords origin, domain, protocol */
    setOrigin(origin: string): this;
    /** Sets pre-request preparation callback hook @keywords hook, preparation, before, callback */
    setPreparation(callback: (apiFetch: ApiFetch) => Promise<void>): this;
    /** Sets default request payload parameters @keywords default, request, params */
    setRequestDefault(request: ApiDefaultValue): this;
    /** Sets request timeout in milliseconds @keywords timeout, ms */
    setTimeout(timeout: number): this;
    /** Sets base path to the API endpoint @keywords url, base */
    setUrl(url: string): this;
    /** Sets request wrapper function @keywords wrapper, middleware */
    setWrapper(wrapper: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>): this;
    /** Executes an HTTP request from a path string or fetch configuration @keywords request, fetch, http */
    request<T = unknown>(pathRequest: string | ApiFetch): Promise<T>;
    /** Sends an HTTP GET request @keywords get, fetch, http */
    get<T = unknown>(request: ApiFetch): Promise<T>;
    /** Sends an HTTP POST request @keywords post, fetch, http */
    post<T = unknown>(request: ApiFetch): Promise<T>;
    /** Sends an HTTP PUT request @keywords put, fetch, http */
    put<T = unknown>(request: ApiFetch): Promise<T>;
    /** Sends an HTTP PATCH request @keywords patch, fetch, http */
    patch<T = unknown>(request: ApiFetch): Promise<T>;
    /** Sends an HTTP DELETE request @keywords delete, fetch, http */
    delete<T = unknown>(request: ApiFetch): Promise<T>;
}