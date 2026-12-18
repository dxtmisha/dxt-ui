// md5:991c588caba10e804684e7e2d64e15eb true
import { type EventHandlerRequest, type EventHandlerWithFetch } from 'nitro/h3';
import { type CmsApiResponse, type CmsAuthSessionData } from '@dxtmisha/cms-api';
/** Creates a Nitro/H3 POST /auth/login route handler for CMS authentication, session creation, and HttpOnly cookie writing via apiCmsAuthLogin. @keywords auth, login, nitro, h3, session, cookie, handler */
export declare function createCmsAuthLoginHandler(options?: CmsNitroAuthHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsAuthSessionData>>>;