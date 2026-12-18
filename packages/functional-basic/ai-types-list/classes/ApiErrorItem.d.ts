// md5:ebcdb11c3a946b988e488f4beee51087 true
/** Encapsulates an API error response with request method, raw response, and matched error criteria @keywords api, error, response */
export declare class ApiErrorItem {
    /** Initializes an ApiErrorItem with request method, Fetch response, and optional matched error @keywords constructor, api, error */
    constructor(method: ApiMethodItem, response: Response, error?: ApiErrorStorageItem | undefined);
    /** Gets the error code from the matched error item @keywords error, code */
    getCode(): string | number | undefined;
    /** Gets the matched error item from storage @keywords error, storage, item */
    getError(): ApiErrorStorageItem | undefined;
    /** Gets the resolved error message from the matched error item or its factory @keywords error, message */
    getMessage(): string | undefined;
    /** Gets the HTTP method used for the request @keywords http, method, request */
    getMethod(): ApiMethodItem;
    /** Gets the raw Fetch response object @keywords fetch, response */
    getResponse(): Response;
    /** Gets the HTTP status code of the response @keywords http, status, code */
    getStatus(): number;
}