// md5:8b48169450942f0da25cf9129cb06a11 true
import type { EventHandlerRequest, EventHandlerWithFetch } from 'nitro/h3';
import type { CmsApiResponse, CmsRoleJson } from '@dxtmisha/cms-api';
/** Creates a Nitro/H3 route handler that fetches a single CMS role (`GET /roles/:id`) by delegating lookup to `apiCmsRoleGet` using the request body. @keywords CMS role get handler Nitro H3 route endpoint API */
export declare function createCmsRoleGetHandler(options?: CmsNitroHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsRoleJson>>>;