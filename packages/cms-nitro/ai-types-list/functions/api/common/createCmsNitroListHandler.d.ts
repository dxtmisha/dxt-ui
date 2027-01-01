// md5:10f8b249927a8be8795949c3c70934a4 true
import { type EventHandlerRequest, type EventHandlerWithFetch } from 'nitro/h3';
import type { CmsApiResponse, CmsDbInstance } from '@dxtmisha/cms-api';
/** Creates a Nitro/H3 list handler that reads query string parameters and delegates execution to `callback`. @keywords nitro, h3, list, handler, query, cms, api, delegate */
export declare function createCmsNitroListHandler<TOptions extends object, TResponse>(callback: (options: TOptions, databaseInstance?: CmsDbInstance) => Promise<CmsApiResponse<TResponse>>, options?: CmsNitroHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<TResponse>>>;