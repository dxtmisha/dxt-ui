// md5:8eb0a7a30953e319016327dbacd08df5 true
import type { EventHandlerRequest, EventHandlerWithFetch } from 'nitro/h3';
import { type CmsApiResponse, type CmsCreatedOrigin } from '@dxtmisha/cms-api';
/** Creates a Nitro/H3 route handler that fetches a single CMS created origin (`GET /created-origins/:id`) by delegating to `apiCmsCreatedOriginGet` with the request body. @keywords created origin, CMS, Nitro, H3, route handler, handler factory, GET, apiCmsCreatedOriginGet, created-origins */
export declare function createCmsCreatedOriginGetHandler(options?: CmsNitroHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsCreatedOrigin>>>;