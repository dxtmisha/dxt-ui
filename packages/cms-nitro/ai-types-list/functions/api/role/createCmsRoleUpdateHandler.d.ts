// md5:b6be88a665bd5975eafe4106e622c7bf true
import type { EventHandlerRequest, EventHandlerWithFetch } from 'nitro/h3';
import { type CmsApiResponse, type CmsRoleJson } from '@dxtmisha/cms-api';
/** Creates a Nitro/H3 route handler for updating a CMS role (`PUT`/`PATCH /roles/:id`), delegating validation and partial updates to `apiCmsRoleUpdate`. @keywords cms role update handler nitro h3 route */
export declare function createCmsRoleUpdateHandler(options?: CmsNitroHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsRoleJson>>>;