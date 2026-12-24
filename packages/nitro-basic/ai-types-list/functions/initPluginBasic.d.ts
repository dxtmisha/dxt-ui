// md5:f718589bc48e2e4474f5101a83f5d7f1 true
/**
 * Initializes Nitro basics: API caching, global server storages (ServerStorage, CookieStorage, ID generator), and H3 middleware wrapping each request in an isolated appContext.
 * @keywords init bootstrap setup nitro plugin cache storage middleware appContext
 */
export declare function initPluginBasic<N extends Partial<NitroApp> = NitroApp>(nitroApp?: N, config?: NitroAppBasicConfig): void;