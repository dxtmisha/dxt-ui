// md5:f96b7c6706f05fe3647707b7717cf19d true
import { type EventHandlerRequest, type EventHandlerWithFetch } from 'nitro/h3';
import { type ApiCmsAuthLogoutAllData, type CmsApiResponse } from '@dxtmisha/cms-api';
/** Creates a Nitro/H3 route handler (`POST /auth/logout-all`) that revokes all active CMS user sessions and clears auth cookies via `apiCmsAuthLogoutAll`. @keywords cms auth logout-all session revocation nitro h3 handler */
export declare function createCmsAuthLogoutAllHandler(options?: CmsNitroAuthHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<ApiCmsAuthLogoutAllData>>>;