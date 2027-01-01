// md5:06da151c0f76f56a79685b0f73d2729c true
import type { CmsApiInitOptions } from '@dxtmisha/cms-api';
import type { NitroApp } from 'nitro/types';

/** Conditionally registers a Nitro `request` lifecycle hook that enforces CSRF validation via `CmsNitroCsrf.verify()` and returns the remaining `CmsApiInitOptions` without `csrf`; registers only when `options.csrf` is `true` or a `CmsNitroCsrfOptions` object. @keywords initCmsCsrf nitro request hook csrf validation cms api options plugin */
export declare function initCmsCsrf<N extends Pick<NitroApp, 'hooks'> = NitroApp>(nitro: N, options?: CmsNitroOptions): CmsApiInitOptions;