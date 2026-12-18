// md5:7cec49981f20e42ab0edc93ac44c66ab true
import { type CmsInitOptions } from '@dxtmisha/cms-api';
/** Normalizes Nitro CMS init options (omitting blank connectionString) and runs initCms, returning seeded origins, permissions, roles, and admin user. @keywords cms, nitro, initCms, initialization, seed, connectionString */
export declare function initCmsNitro(options?: CmsInitOptions): Promise<CmsNitroInitResult>;