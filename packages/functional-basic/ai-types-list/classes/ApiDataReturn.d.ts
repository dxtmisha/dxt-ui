// md5:36318b4eb80ed43c24386bf6ca91cf29 true
/** Processes and prepares data returned from an API request. @keywords api, response, data, handler */
export declare class ApiDataReturn<T = unknown> {
    /** Creates an ApiDataReturn instance with fetch config, response, preparation end data, and optional error. @keywords constructor, apiFetch, response, error */
    constructor(apiFetch: ApiFetch, query: Response, end: ApiPreparationEnd, error?: ApiErrorItem | undefined);
    /** Returns processed API data. @keywords get, data, processed, api */
    get(): ApiData<T>;
    /** Returns processed API data combined with the provided status object. @keywords getAndStatus, data, status, api */
    getAndStatus(status: ApiStatus): ApiData<T>;
    /** Returns raw API data received from the response, or undefined if unavailable. @keywords getData, raw, data, api */
    getData(): ApiData<T> | undefined;
    /** Initializes the instance by reading data from the response. @keywords init, async, response, parse */
    init(): Promise<this>;
}