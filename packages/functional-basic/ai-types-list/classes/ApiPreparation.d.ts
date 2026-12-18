// md5:2815f0bdabeed56e2f38eed2c90ddf78 true
/** Manages pre-request preparation and post-response analysis hooks. @keywords api, request, preparation, lifecycle, hooks */
export declare class ApiPreparation {
    /** Sets the pre-request callback and returns this instance. @keywords set, before, request, callback, hook */
    set(callback?: (apiFetch: ApiFetch) => Promise<void>): this;
    /** Sets the post-request callback and returns this instance. @keywords setEnd, after, response, callback, hook */
    setEnd(callback?: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>): this;
    /** Executes pre-request preparation when active. @keywords make, execute, before, request, preparation */
    make(active: boolean, apiFetch: ApiFetch): Promise<void>;
    /** Executes post-request analysis on the response when active. @keywords makeEnd, analyze, response, after, request */
    makeEnd(active: boolean, query: Response, apiFetch: ApiFetch): Promise<ApiPreparationEnd>;
}