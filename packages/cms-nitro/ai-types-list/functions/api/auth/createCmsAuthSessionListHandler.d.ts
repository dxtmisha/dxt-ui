// md5:c8d112c6d87f958dbc40e2e4c678ce46 true
import { type EventHandlerRequest, type EventHandlerWithFetch } from 'nitro/h3';
import { type CmsApiResponse, type CmsSessionPublicItem } from '@dxtmisha/cms-api';
/** Creates a Nitro/H3 route handler (`GET /auth/sessions`) to list active sessions of the authenticated CMS user via `apiCmsAuthSessionList`. @keywords nitro, h3, auth, sessions, list, handler, cms */
export declare function createCmsAuthSessionListHandler(options?: CmsNitroAuthHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsSessionPublicItem[]>>>;