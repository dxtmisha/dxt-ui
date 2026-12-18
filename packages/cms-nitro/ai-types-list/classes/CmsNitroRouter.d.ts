// md5:b66a38e25353095eb7d6607e3927ef6f true
import { H3 } from 'nitro/h3';
/** Builds and mounts the standalone H3 router for CMS API endpoints under `basePath`. @keywords cms, nitro, h3, router, basePath, api */
export declare class CmsNitroRouter extends CmsNitroBasePathAbstract {
    /** Initializes the CMS Nitro router builder with optional configuration. @keywords cms, nitro, router, constructor, options */
    constructor(options?: CmsNitroRouterOptions);
    /** Checks if routes have already been registered and mounted via `init()`. @keywords initialized, state, routes, status */
    isInitialized(): boolean;
    /** Returns the internal CMS H3 sub-application instance before mounting. @keywords h3, app, sub-application, cms */
    getApp(): H3;
    /** Returns the root H3 router instance. @keywords h3, router, root */
    getRouter(): H3;
    /** Idempotently registers CMS API routes, mounts the sub-application at `basePath`, and returns the root H3 router. @keywords init, register, mount, routes, idempotent, h3, router */
    init(): H3;
}