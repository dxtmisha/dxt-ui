// md5:20983acf7ac4f4c7d3f1b5c118fa0aa5 true
import type { EventHandlerRequest, EventHandlerWithFetch } from 'nitro/h3';
import type { CmsApiResponse, CmsAuthSessionData } from '@dxtmisha/cms-api';
/** Creates a Nitro/H3 route handler resolving the authenticated CMS user (GET /auth/me), delegating session resolution and sliding cookie refresh to apiCmsAuthMe. @keywords cms auth me handler session cookie nitro h3 */
export declare function createCmsAuthMeHandler(options?: CmsNitroAuthHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsAuthSessionData>>>;