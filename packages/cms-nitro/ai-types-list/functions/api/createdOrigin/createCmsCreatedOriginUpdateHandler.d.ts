// md5:d74a79ff08c5673f73fbee434001d905 true
import type { EventHandlerRequest, EventHandlerWithFetch } from 'nitro/h3';
import { type CmsApiResponse, type CmsCreatedOrigin } from '@dxtmiga/cms-api';
/** Creates a Nitro/H3 route handler for updating a CMS created origin via PUT/PATCH `/created-origins/:id`, delegating validation and partial updates. @keywords CMS created origin update handler Nitro H3 route */
export declare function createCmsCreatedOriginUpdateHandler(options?: CmsNitroHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsCreatedOrigin>>>;