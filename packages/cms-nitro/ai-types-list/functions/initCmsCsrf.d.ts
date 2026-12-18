// md5:527fa7e348c3a56f544f1b790704bb5e true
import type { CmsInitOptions } from '@dxtmisha/cms-api';
import type { NitroApp } from 'nitro/types';
/** Conditionally registers a Nitro `request` hook enforcing CSRF validation via `CmsNitroCsrf.verify()` and returns `CmsInitOptions` without `csrf`. @keywords nitro, csrf, request hook, cms init, security */
export declare function initCmsCsrf<N extends Pick<NitroApp, 'hooks'> = NitroApp>(nitro: N, options?: CmsNitroOptions): CmsInitOptions;