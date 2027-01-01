// md5:baed62502d5f42ff4c73ded86b1b588f true
import type { EventHandlerRequest, EventHandlerWithFetch } from 'nitro/h3';
import { type CmsApiResponse } from '@dxtmisha/cms-api';
/** Creates Nitro/H3 route handler for soft-deleting a CMS permission (`DELETE /permissions/:id`), delegating validation and deletion to `apiCmsPermissionDelete`. @keywords CMS permission delete handler Nitro H3 route soft-delete */
export declare function createCmsPermissionDeleteHandler(options?: CmsNitroHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<void>>>;