// md5:f7688bd546270e5c131c4f7190009a67 true
/** Manages default API request data @keywords api default request data */
export declare class ApiDefault {
    /** Gets the default request data or undefined @keywords get default request data */
    get(): Record<string, unknown> | undefined;
    /** Sets default request data and returns instance for chaining @keywords set default request data */
    set(request: ApiDefaultValue): this;
    /** Checks if default request data exists @keywords has default request data check */
    is(): boolean;
    /** Merges default data into the request @keywords merge default request data */
    request(request?: ApiFetch['request']): ApiFetch['request'];
}