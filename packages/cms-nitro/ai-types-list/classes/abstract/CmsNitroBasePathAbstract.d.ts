// md5:0d0c6ac2d94d31c97c3da6b70e712633 true
/** Abstract base class providing normalized base and display URL paths for CMS Nitro builders and plugins. @keywords cms nitro basePath displayBasePath router plugin */
export declare abstract class CmsNitroBasePathAbstract {
    /** Initializes normalized route and display base paths from configuration options. @keywords constructor basePath config initialization */
    constructor(options?: CmsNitroBasePathConfig);
    /** Returns the normalized base URL path prefix for route registration and mounting. @keywords basePath route prefix URL */
    getBasePath(): string;
    /** Returns the display base URL path ('/' for root). @keywords displayBasePath URL root path */
    getDisplayBasePath(): string;
}