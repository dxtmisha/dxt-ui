// md5:42be92a11f0a7280da8b5a30f0dfe4e1 true
import type { App, Plugin } from 'vue';
import type { RouteRecordRaw, Router, RouterOptions } from 'vue-router';
import type { FunctionalPluginOptions } from '@dxtmisha/functional';

/** Base Nitro app initialization config. @keywords nitro app basic config api cache */
export type NitroAppBasicConfig = {
    /** API cache configuration. */
    api?: {
        /** Cache storage key prefix. */
        cacheStorageKey?: string;
        /** Cache cleanup age threshold. */
        cacheStepAgeClearOld?: number;
    };
};

/** Partial Vue Router options. @keywords nitro app router options */
export type NitroAppRouterOptions = Partial<RouterOptions>;

/** Vue plugin entry with explicit options for `uiCreateApp`. @keywords nitro app plugin config */
export interface NitroAppPluginConfig {
    /** Vue plugin instance. */
    plugin: Plugin;
    /** Optional config passed as the second argument to `app.use(plugin, options)`. */
    options?: unknown;
}

/** Vue plugin entry: a plugin directly or a `{ plugin, options }` object. @keywords nitro app plugin item */
export type NitroAppPluginItem = Plugin | NitroAppPluginConfig;

/** Nitro app initialization options. @keywords nitro app options router plugins teleport init */
export interface NitroAppOptions extends FunctionalPluginOptions {
    /** Router configuration. */
    appRouter?: {
        /** Route records. */
        routes: RouteRecordRaw[];
        /** Router creation options. */
        options?: NitroAppRouterOptions;
        /** Router base path. */
        base?: string;
    };
    /** Additional Vue plugins registered via `app.use(...)`. */
    plugins?: readonly NitroAppPluginItem[];
    /** Body selector for teleporting. */
    teleportBody?: string;
    /** Callback invoked after app, router, plugins, and context setup. */
    init?: (app: App<Element>, router: Router | undefined) => void;
}

/** Key storing the server-side storage object in Vue app context. @keywords nitro app storage key */
export declare const NITRO_APP_STORAGE = "__ui_server_storage";

/** Key storing the server-side cookie object in Vue app context. @keywords nitro app cookie key */
export declare const NITRO_APP_COOKIE = "__ui_server_cookie";

/** Key storing the server-side headers object in Vue app context. @keywords nitro api headers key */
export declare const NITRO_API_HEADERS = "__ui_server_headers";