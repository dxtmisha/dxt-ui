// md5:c93dfbae06199c7e9a8c5cce00ba4447 true
import type { CmsInitOptions } from '@dxtmisha/cms-api';
/** Normalizes a PostgreSQL connection string into a `CmsInitOptions` partial object, returning an empty object if omitted or blank. @keywords postgres, connectionString, CmsInitOptions, normalize, config */
export declare function resolveCmsConnection(connectionString?: string | null): Pick<CmsInitOptions, 'connectionString'>;