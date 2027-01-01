// md5:58ba1b3cda62ac094829c2975a0161cf true
import type { EventHandlerRequest, EventHandlerWithFetch } from 'nitro/h3';
import { type CmsApiResponse, type CmsRoleJson } from '@dxtmisha/cms-api';
/** Creates a Nitro/H3 route handler for creating a CMS role (`POST /roles`). @keywords cms role handler create nitro */
export declare function createCmsRoleCreateHandler(options?: CmsNitroHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsRoleJson>>>;