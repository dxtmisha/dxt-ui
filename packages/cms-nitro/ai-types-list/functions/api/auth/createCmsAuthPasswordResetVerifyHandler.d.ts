// md5:eebc9175679192e85070bceaae6d48e6 true
import { type EventHandlerRequest, type EventHandlerWithFetch } from 'nitro/h3';
import { type CmsApiResponse, type CmsPasswordResetVerifyResult } from '@dxtmisha/cms-api';
/**
 * Creates a Nitro / H3 route handler for verifying a CMS password reset email token or SMS code (`POST /auth/password-reset/verify`).
 * Delegates validation, rate limiting, and SMS attempt tracking to `apiCmsAuthPasswordResetVerify`.
 * @keywords password reset verify, CMS auth, Nitro handler, H3 route, SMS code, email token
 */
export declare function createCmsAuthPasswordResetVerifyHandler(options?: CmsNitroAuthHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsPasswordResetVerifyResult>>>;