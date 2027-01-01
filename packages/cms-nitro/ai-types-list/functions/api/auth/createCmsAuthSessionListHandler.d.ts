// md5:87ad7960e0b47e375bd95d9ae6864520 true
import type { EventHandlerRequest, EventHandlerWithFetch } from 'nitro/h3';
import { type CmsApiResponse, type CmsSessionPublicItem } from '@dxtmisha/cms-api';
/** Creates a Nitro/H3 route handler listing active sessions of the authenticated CMS user (GET /auth/sessions), delegating authentication and listing to apiCmsAuthSessionList. @keywords auth sessions list handler cms nitro h3 route */
export declare function createCmsAuthSessionListHandler(options?: CmsNitroAuthHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<CmsSessionPublicItem[]>>>;