// md5:9d6509008682fc3b1e8be13a34a15a4d true
/** Creates an isolated `ApiInstance` client for a map provider REST API, always ensuring a trailing slash on the base URL so relative paths resolve safely. @keywords createMapApiClient map api client baseUrl isolated provider */
export declare function createMapApiClient(baseUrl: string): ApiInstance;
/** Performs an isolated GET JSON request via a map provider `ApiInstance`; throws a structured `ErrorCenterError` when the HTTP status is 400 or greater. @keywords requestMapJson map api get json request errorCenter headers query */
export declare function requestMapJson<Response>(client: ApiInstance, path: string, parameters?: Record<string, unknown>, headers?: Record<string, string>, errorCenter?: ErrorCenterInstance): Promise<Response>;