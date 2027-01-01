// md5:accc546b594e6d0d8a74f7c6a82561d4 true
import type { EventHandlerRequest, EventHandlerWithFetch } from 'nitro/h3';
import { type CmsApiResponse, type CmsDbCreatedOriginJson, type CmsPermission } from '@dxtmisha/cms-api';
/** Creates a Nitro/H3 route handler that fetches a single CMS permission (`GET /permissions/:id`) by delegating to `apiCmsPermissionGet`. @keywords CMS permission handler, GET route, Nitro, H3, permission lookup, createCmsPermissionGetHandler */
export declare function createCmsPermissionGetHandler(options?: CmsNitroHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsDbCreatedOriginJson<CmsPermission>>>>;