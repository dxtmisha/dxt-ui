// md5:a19236ab14e22d66dd31efe6a6f5fd54 true
import type { EventHandlerRequest, EventHandlerWithFetch } from 'nitro/h3';
import { type CmsApiResponse, type CmsCreatedOrigin } from '@dxtmisha/cms-api';
/** Creates a Nitro/H3 route handler for creating a CMS created origin (`POST /created-origins`), delegating validation and persistence to `apiCmsCreatedOriginCreate`. @keywords route handler, created origin, CMS, Nitro, H3, POST endpoint, create */
export declare function createCmsCreatedOriginCreateHandler(options?: CmsNitroHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsCreatedOrigin>>>;