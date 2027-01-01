// md5:012fb4f42998fb2ffc4620caa9fc81d6 true
import type { CmsApiInitOptions } from '@dxtmicha/cms-api';
/** Normalizes a PostgreSQL connection string into an object for spreading into `CmsApiInitOptions`; returns an empty object when omitted, non-string, empty, or whitespace-only. @keywords resolve connection string postgres cms init */
export declare function resolveCmsConnection(connectionString?: string | null): Pick<CmsApiInitOptions, 'connectionString'>;