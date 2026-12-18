// md5:da7dc9d3b3e18ea67b1570933c5b00af true
import { type EventHandlerRequest, type EventHandlerWithFetch } from 'nitro/h3';
import { type CmsApiResponse, type CmsAuthSessionData } from '@dxtmisha/cms-api';
/** Creates a Nitro/H3 GET /auth/me handler resolving the authenticated CMS user with sliding cookie refresh via apiCmsAuthMe. @keywords auth, session, me, nitro, h3, handler, cms */
export declare function createCmsAuthMeHandler(options?: CmsNitroAuthHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsAuthSessionData>>>;