// md5:86e5b53c1d1d96570641cd6f6d29cb40 true
/** Path matcher rule for Nitro CSRF middleware (`string` prefix or `RegExp`). @keywords CSRF path matcher Nitro */
export type CmsNitroCsrfPathRule = string | RegExp;
/** Configuration for Nitro CSRF `Origin`/`Referer` protection. @keywords CSRF security options Nitro */
export interface CmsNitroCsrfOptions {
    /** Allowed request origins. @keywords CSRF allowed origins */
    allowedOrigins?: readonly string[];
    /** Allow matching request `Host`/`X-Forwarded-Host` when `allowedOrigins` is omitted. @keywords CSRF same-host */
    allowSameHost?: boolean;
    /** Block explicit `Sec-Fetch-Site: cross-site` requests when origin is not allowed. @keywords CSRF Sec-Fetch-Site */
    checkSecFetchSite?: boolean;
    /** Pathnames to protect; defaults to `['/api']`. @keywords CSRF include paths */
    includePaths?: readonly CmsNitroCsrfPathRule[];
    /** Pathnames exempt from CSRF validation. @keywords CSRF exclude paths */
    excludePaths?: readonly CmsNitroCsrfPathRule[];
    /** Custom HTTP 403 CSRF mismatch message. @keywords CSRF error message */
    message?: string;
}
/** Options for initializing the CMS Nitro plugin. @keywords CMS Nitro plugin options */
export interface CmsNitroOptions extends CmsApiInitOptions {
    /** CSRF protection setup. @keywords CSRF option */
    csrf?: boolean | CmsNitroCsrfOptions;
}
/** Result of initializing CMS database records in Nitro. @keywords CMS Nitro init result */
export type CmsNitroInitResult = CmsSeedResult;
/** Shared base path configuration for CMS Nitro. @keywords CMS Nitro base path */
export interface CmsNitroBasePathConfig {
    /** Base URL path prefix for CMS routes; defaults to `'/api/cms'`. @keywords base path CMS */
    basePath?: string | null;
}
/** Runtime configuration stored under `runtimeConfig.cms`. @keywords CMS Nitro runtime config */
export interface CmsNitroRuntimeConfig extends CmsNitroBasePathConfig {
    /** Optional public base URL for the CMS UI. @keywords CMS base URL */
    baseUrl?: string;
    /** Optional PostgreSQL connection string. @keywords database connection string */
    connectionString?: string;
    /** CSRF protection setup. @keywords CSRF option */
    csrf?: boolean | CmsNitroCsrfOptions;
}
/** Options for the CMS Nitro Vite plugin. @keywords CMS Nitro Vite plugin options */
export interface CmsNitroVitePluginOptions extends CmsNitroRuntimeConfig {
    /** Auto-register the CMS Nitro runtime plugin; defaults to `true`. @keywords Nitro plugin auto-register */
    plugin?: boolean;
}
/** Base options for CMS Nitro route handlers. @keywords CMS Nitro handler options */
export interface CmsNitroHandlerOptions {
    /** Optional CMS database instance manager. @keywords database instance handler */
    databaseInstance?: CmsDbInstance;
}
/** Options for CMS Nitro auth route handlers. @keywords CMS Nitro auth handler options */
export interface CmsNitroAuthHandlerOptions extends CmsNitroHandlerOptions {
    /** Optional `CmsAuth` configuration overrides. @keywords auth config */
    authConfig?: CmsAuthConfig;
}
/** Options for `CmsNitroRouter`. @keywords CMS Nitro router options */
export interface CmsNitroRouterOptions extends CmsNitroRuntimeConfig, CmsNitroAuthHandlerOptions {
}
/** Vite plugin extended with Nitro module configuration. @keywords CMS Nitro Vite plugin */
export interface CmsNitroVitePlugin extends Plugin {
    /** Nitro module registration hook. @keywords Nitro module hook */
    nitro: NitroModule;
}
/** Package name for CMS Nitro integration. @keywords package name CMS Nitro */
export declare const CMS_NITRO_PACKAGE_NAME = "@dxtmisha/cms-nitro";
/** Package subpath for the catch-all Nitro handler. @keywords handler export path */
export declare const CMS_NITRO_HANDLER_ID = "@dxtmisha/cms-nitro/handler";
/** Package subpath for the Nitro runtime plugin. @keywords plugin export path */
export declare const CMS_NITRO_PLUGIN_ID = "@dxtmisha/cms-nitro/plugin";
/** Vite plugin name for CMS Nitro integration. @keywords Vite plugin name */
export declare const CMS_NITRO_VITE_PLUGIN_NAME = "cms-ui-nitro-vite-plugin";
/** Default base URL path prefix for CMS API routes. @keywords default base path CMS */
export declare const CMS_NITRO_DEFAULT_BASE_PATH = "/api/cms";
declare module 'nitro/types' {
    interface NitroRuntimeConfig {
        /** CMS runtime configuration. @keywords CMS runtime config */
        cms?: CmsNitroRuntimeConfig;
    }
}