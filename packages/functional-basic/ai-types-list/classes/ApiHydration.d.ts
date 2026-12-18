// md5:da03bb92a3d5920db2adff8ee42d7e0f true
/** Collects API data during SSR for client-side hydration. @keywords ssr, hydration, api, client, state */
export declare class ApiHydration {
    /** Initializes the API response with hydration data. @keywords init, hydration, response, ssr */
    initResponse(response: ApiResponse): void;
    /** Stores an API response for client-side hydration. @keywords save, store, hydration, api, client */
    toClient<T>(apiFetch: ApiFetch, response: T): void;
    /** Serializes hydration data into an HTML script string for the client. @keywords serialize, toString, html, script, hydration */
    toString(): string;
}