// md5:765c74635d47fbea9b3e807ce98b12f0 true
import type { NitroApp } from 'nitro/types';
/** Initializes the CMS plugin for Nitro, optionally registers CSRF request protection, and seeds origins, permissions, roles, and the admin user on server startup. @keywords initPluginCmsNitro cms nitro plugin bootstrap startup csrf seed permissions roles */
export declare function initPluginCmsNitro<N extends Pick<NitroApp, 'hooks'> = NitroApp>(nitro: N, options?: CmsNitroOptions): Promise<CmsNitroInitResult>;