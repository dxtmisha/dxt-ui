// md5:e29c5c795918c2746514b524f84b95fd true
import { type H3Event } from 'nitro/h3';
/** Safely reads and normalizes an optional JSON/object request body from an H3 event into a plain object or empty object. @keywords h3 body request-body nitro cms auth json */
export declare function readCmsNitroAuthBody<T extends object = Record<string, unknown>>(event: H3Event): Promise<Partial<T>>;
/** Executes an async CMS auth operation in an isolated per-request CookieStorage and ServerStorage context bound to an H3 event. @keywords h3 nitro cms auth cookie-storage server-storage context */
export declare function executeCmsNitroAuth<T>(event: H3Event, callback: () => Promise<T>): Promise<T>;