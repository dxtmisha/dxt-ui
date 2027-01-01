// md5:cc79754c5ee6505b810e31ae5bdcfd14 true
import type { EventHandlerRequest, EventHandlerWithFetch } from 'nitro/h3';
import { type ApiCmsAuthLogoutData, type CmsApiResponse } from '@dxtmisha/cms-api';
/** Creates a Nitro/H3 route handler that revokes the current CMS user session (`POST /auth/logout`), delegating session revocation and `HttpOnly` cookie cleanup to `apiCmsAuthLogout`. @keywords cms auth logout handler nitro h3 session cookie revoke */
export declare function createCmsAuthLogoutHandler(options?: CmsNitroAuthHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<ApiCmsAuthLogoutData>>>;