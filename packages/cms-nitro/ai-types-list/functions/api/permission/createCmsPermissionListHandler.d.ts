// md5:7b0c83085a9fe9037e4583fa80651eea true
import type { EventHandlerRequest, EventHandlerWithFetch } from 'nitro/h3';
import type { CmsApiListResponse, CmsApiResponse, CmsDbCreatedOriginJson, CmsPermission } from '@dxtmisha/cms-api';
/** Creates a Nitro/H3 route handler for listing CMS permissions (`GET /permissions`), delegating filtering, search, sorting, and pagination to `apiCmsPermissionList`. @keywords CMS permissions list handler Nitro H3 route pagination */
export declare function createCmsPermissionListHandler(options?: CmsNitroHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsApiListResponse<CmsDbCreatedOriginJson<CmsPermission>>>>>;