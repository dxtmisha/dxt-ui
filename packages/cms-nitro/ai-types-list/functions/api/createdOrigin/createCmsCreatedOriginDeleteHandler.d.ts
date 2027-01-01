// md5:425bd69646e944d0930a3a356dc03e23 true
import type { EventHandlerRequest, EventHandlerWithFetch } from 'nitro/h3';
import { type CmsApiResponse } from '@dxtmisha/cms-api';
/** Creates a Nitro/H3 route handler for soft-deleting a CMS created origin (`DELETE /created-origins/:id`) via `apiCmsCreatedOriginDelete`. @keywords cms created origin delete handler nitro h3 route soft delete */
export declare function createCmsCreatedOriginDeleteHandler(options?: CmsNitroHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<void>>>;