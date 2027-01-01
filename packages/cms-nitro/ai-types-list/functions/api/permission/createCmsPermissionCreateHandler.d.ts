// md5:746ff37bcd05f99c471ba7c674c0b624 true
import type { EventHandlerRequest, EventHandlerWithFetch } from 'nitro/h3';
import { type CmsApiResponse, type CmsDbCreatedOriginJson, type CmsPermission } from '@dxtmisha/cms-api';
/** Creates a Nitro/H3 route handler for creating a CMS permission (`POST /permissions`), delegating validation and persistence to `apiCmsPermissionCreate`. @keywords create permission handler nitro h3 route POST cms */
export declare function createCmsPermissionCreateHandler(options?: CmsNitroHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsDbCreatedOriginJson<CmsPermission>>>>;