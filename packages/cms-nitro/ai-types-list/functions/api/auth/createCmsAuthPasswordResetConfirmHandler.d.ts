// md5:40d233729f1e8a3130eae1d67f21cc24 true
import { type EventHandlerRequest, type EventHandlerWithFetch } from 'nitro/h3';
import { type CmsApiResponse, type CmsPasswordResetConfirmResult } from '@dxtmisha/cms-api';
/** Creates a Nitro/H3 route handler confirming a CMS password reset via email token or SMS code (`POST /auth/password-reset/confirm`); delegates password validation, hash update, token invalidation, session revocation and cookie clearing to `apiCmsAuthPasswordResetConfirm`. @keywords password reset confirm handler nitro h3 cms auth token sms */
export declare function createCmsAuthPasswordResetConfirmHandler(options?: CmsNitroAuthHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsPasswordResetConfirmResult>>>;