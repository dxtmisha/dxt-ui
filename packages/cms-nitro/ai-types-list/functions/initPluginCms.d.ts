// md5:29f8ae83d565f96120fdb2f74dadeb42 true
import type { NitroApp } from 'nitro/types';
/** Initializes the CMS Nitro plugin, optionally registers CSRF protection via `initCmsCsrf()`, and runs `initCmsNitro()` on server startup. @keywords cms, nitro, plugin, csrf, init, startup, seed */
export declare function initPluginCms<N extends Pick<NitroApp, 'hooks'> = NitroApp>(nitro: N, options?: CmsNitroOptions): Promise<CmsNitroInitResult>;