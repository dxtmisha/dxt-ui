// md5:8ee143e7e7c7885ea4475d41a58fa855 true
/** Manages HTTP request headers. @keywords http, headers, api, request */
export declare class ApiHeaders {
    /** Returns merged request headers with optional Content-Type, or undefined. @keywords get, headers, content-type, merge */
    get(value?: Record<string, string> | null, type?: string | undefined | null): Record<string, string> | undefined;
    /** Sets default headers and returns the instance for chaining. @keywords set, default-headers, chaining */
    set(headers: ApiHeadersValue): this;
    /** Returns merged headers based on request data and optional Content-Type, or undefined. @keywords get, request, headers, content-type */
    getByRequest(request?: ApiFetch['request'], value?: Record<string, string> | null, type?: string | undefined | null): Record<string, string> | undefined;
}