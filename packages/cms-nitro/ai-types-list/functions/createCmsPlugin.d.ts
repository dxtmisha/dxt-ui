// md5:2c48a971ff8cc66d8879eb6df706f5d7 true
import type { NitroAppPlugin } from 'nitro/types';
/** Creates a Nitro runtime plugin to initialize the CMS database, seed default records, and optionally enable CSRF protection via runtime config. @keywords nitro, plugin, cms, database, seed, csrf */
export declare function createCmsPlugin(): NitroAppPlugin;