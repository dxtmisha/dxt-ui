// md5:d55639237012f2b110567600455a8b0d true
import type { EventHandlerRequest, EventHandlerWithFetch } from 'nitro/h3';
import { type CmsApiListResponse, type CmsApiResponse, type CmsCreatedOrigin } from '@dxtmisha/cms-api';
/** Creates a Nitro/H3 route handler for listing CMS created origins (GET /created-origins), delegating filtering, search, sorting, and pagination to the CMS API list function. @keywords CMS created origins, list handler, Nitro route, H3 event handler, pagination, search, sort, filter */
export declare function createCmsCreatedOriginListHandler(options?: CmsNitroHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsApiListResponse<CmsCreatedOrigin>>>>;