// md5:abec080d5d98aad051b17340893684b1 true
import type { CmsAuthConfig, CmsDbInstance, CmsInitOptions, CmsSeedResult } from '@dxtmisha/cms-api';
import type { NitroModule } from 'nitro/types';
import type { Plugin } from 'vite';
export type CmsNitroCsrfPathRule = string | RegExp;
/** Nitro CSRF `Origin`/`Referer` protection options. @keywords csrf, nitro, security */
export interface CmsNitroCsrfOptions {
    /** Explicitly allowed request origins (e.g. `['https://admin.example.com']`). */
    allowedOrigins?: readonly string[];
    /** Allow matching `Host` / `X-Forwarded-Host` when `allowedOrigins` is omitted (defaults to `true`). */
    allowSameHost?: boolean;
    /** Block `Sec-Fetch-Site: cross-site` requests not in `allowedOrigins` (defaults to `true`). */
    checkSecFetchSite?: boolean;
    /** Pathnames to protect (defaults to `['/api']`; pass `[]` to check all paths). */
    includePaths?: readonly CmsNitroCsrfPathRule[];
    /** Pathnames exempt from CSRF validation (e.g. webhooks). */
    excludePaths?: readonly CmsNitroCsrfPathRule[];
    /** Custom HTTP 403 error message on CSRF mismatch. */
    message?: string;
}
/** Configuration options for initializing the CMS Nitro plugin. @keywords nitro, init, csrf */
export interface CmsNitroOptions extends CmsInitOptions {
    /** CSRF protection setup (`true` for defaults or custom `CmsNitroCsrfOptions`). */
    csrf?: boolean | CmsNitroCsrfOptions;
}
export type CmsNitroInitResult = CmsSeedResult;
export interface CmsNitroBasePathConfig {
    /** Base URL path prefix for CMS routes (defaults to `'/api/cms'`). */
    basePath?: string | null;
}
/** Runtime configuration stored under `runtimeConfig.cms` in Nitro. @keywords nitro, runtimeConfig, cms */
export interface CmsNitroRuntimeConfig extends CmsNitroBasePathConfig {
    /** PostgreSQL connection string (prefer `DATABASE_URL` or `NITRO_CMS_CONNECTION_STRING` at runtime). */
    connectionString?: string;
    /** CSRF protection setup (`true` for defaults or custom `CmsNitroCsrfOptions`). */
    csrf?: boolean | CmsNitroCsrfOptions;
}
/** Configuration options for the CMS Nitro Vite plugin. @keywords vite, nitro, plugin */
export interface CmsNitroVitePluginOptions extends CmsNitroRuntimeConfig {
    /** Auto-register the CMS Nitro runtime plugin (defaults to `true`). */
    plugin?: boolean;
}
/** Configuration options for CMS Nitro authentication route handlers. @keywords auth, nitro, handler */
export interface CmsNitroAuthHandlerOptions {
    /** `CmsAuth` configuration overrides. */
    authConfig?: CmsAuthConfig;
    /** CMS database instance manager. */
    databaseInstance?: CmsDbInstance;
}
/** Configuration options for `CmsNitroRouter`. @keywords router, nitro, cms */
export interface CmsNitroRouterOptions extends CmsNitroRuntimeConfig, CmsNitroAuthHandlerOptions {
}
/** Vite plugin instance extended with a Nitro module configuration hook. @keywords vite, nitro, plugin */
export interface CmsNitroVitePlugin extends Plugin {
    /** Nitro module registration hook. */
    nitro: NitroModule;
}
/** Package name for CMS Nitro integration. */
export declare const CMS_NITRO_PACKAGE_NAME = "@dxtmisha/cms-nitro";
/** Package subpath export for the catch-all Nitro handler. */
export declare const CMS_NITRO_HANDLER_ID = "@dxtmisha/cms-nitro/handler";
/** Package subpath export for the Nitro runtime plugin. */
export declare const CMS_NITRO_PLUGIN_ID = "@dxtmisha/cms-nitro/plugin";
/** Vite plugin name for CMS Nitro integration. */
export declare const CMS_NITRO_VITE_PLUGIN_NAME = "cms-ui-nitro-vite-plugin";
/** Default base URL path prefix for CMS API routes. */
export declare const CMS_NITRO_DEFAULT_BASE_PATH = "/api/cms";
declare module 'nitro/types' {
    interface NitroRuntimeConfig {
        /** CMS runtime configuration. */
        cms?: CmsNitroRuntimeConfig;
    }
}