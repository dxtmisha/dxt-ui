// md5:a2490f070c8ebaaf33840b4e72b909ee true
import type { EventHandlerRequest, EventHandlerWithFetch } from 'nitro/h3';
import { type CmsApiListResponse, type CmsApiResponse, type CmsRoleJson } from '@dxtmisha/cms-api';
/** Creates a Nitro/H3 route handler for listing CMS roles (GET /roles), delegating filtering, search, sorting, and pagination to `apiCmsRoleList`. @keywords CMS roles list handler nitro h3 route get pagination */
export declare function createCmsRoleListHandler(options?: CmsNitroHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsApiListResponse<CmsRoleJson>>>>;