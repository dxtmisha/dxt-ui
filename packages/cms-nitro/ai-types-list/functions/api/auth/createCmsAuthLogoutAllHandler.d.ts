// md5:ba09e1b02b8feba3ebbf8eb1a4ec3329 true
import type { EventHandlerRequest, EventHandlerWithFetch } from 'nitro/h3';
import { type ApiCmsAuthLogoutAllData, type CmsApiResponse } from '@dxtmisha/cms-api';
/** Creates a Nitro/H3 route handler for revoking all active CMS user sessions (`POST /auth/logout-all`), delegating session revocation and cookie cleanup to `apiCmsAuthLogoutAll`. @keywords cms auth logout all sessions revoke handler nitro h3 */
export declare function createCmsAuthLogoutAllHandler(options?: CmsNitroAuthHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<ApiCmsAuthLogoutAllData>>>;