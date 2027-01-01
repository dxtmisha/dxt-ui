// md5:f05a2363cffc4a8e6b31ab562230e920 true
import { type EventHandlerRequest, type EventHandlerWithFetch } from 'nitro/h3';
import { type CmsApiResponse, type CmsPasswordResetRequestResult } from '@dxtmisha/cms-api';
/** Creates a Nitro/H3 route handler that requests a CMS password reset via email or SMS (`POST /auth/password-reset/request`), delegating provider checks, anti-enumeration, rate limiting, and delivery to the CMS auth API. @keywords cms auth password reset request handler nitro h3 route */
export declare function createCmsAuthPasswordResetRequestHandler(options?: CmsNitroAuthHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsPasswordResetRequestResult>>>;