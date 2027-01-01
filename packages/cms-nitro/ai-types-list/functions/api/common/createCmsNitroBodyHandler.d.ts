// md5:6b673b2ae27ce726b67b52d36756e9ef true
import { type EventHandlerRequest, type EventHandlerWithFetch } from 'nitro/h3';
import type { CmsApiResponse, CmsDbInstance } from '@dxtmisha/cms-api';
/** Creates a Nitro / H3 route handler that reads the JSON request body and delegates to the CMS API callback. @keywords createCmsNitroBodyHandler, Nitro, H3, body handler, CMS API, route handler, request body, JSON */
export declare function createCmsNitroBodyHandler<TOptions extends object, TResponse>(callback: (options: TOptions, databaseInstance?: CmsDbInstance) => Promise<CmsApiResponse<TResponse>>, options?: CmsNitroHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<TResponse>>>;