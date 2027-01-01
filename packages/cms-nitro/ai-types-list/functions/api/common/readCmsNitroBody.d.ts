// md5:5200e0912d1641d6a22dc515928cdf8e true
import { type H3Event } from 'nitro/h3';
/** Safely reads and normalizes an optional JSON/object request body from an H3 event, returning an empty object when absent. @keywords body parser request payload h3 event cms nitro normalize read */
export declare function readCmsNitroBody<T extends object = Record<string, unknown>>(event: H3Event): Promise<Partial<T>>;