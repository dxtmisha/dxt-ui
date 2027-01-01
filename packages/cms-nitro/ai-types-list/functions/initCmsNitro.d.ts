// md5:1d99fb433e304eb233570af9b31f6915 true
import { type CmsApiInitOptions } from '@dxtmisha/cms-api';
/** Normalizes CMS init options for Nitro (omits empty/whitespace `connectionString`) and runs `initCmsApi`. @keywords cms nitro init options connectionString setup */
export declare function initCmsNitro(options?: CmsApiInitOptions): Promise<CmsNitroInitResult>;