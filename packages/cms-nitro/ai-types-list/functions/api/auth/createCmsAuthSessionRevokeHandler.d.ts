// md5:bede7ed73d3b01b10a840a3861cee328 true
import { type EventHandlerRequest, type EventHandlerWithFetch } from 'nitro/h3';
import { type ApiCmsAuthSessionRevokeData, type CmsApiResponse } from '@dxtmisha/cms-api';
/** Creates a Nitro/H3 route handler to revoke a CMS user session (`POST /auth/sessions/revoke` or `DELETE /auth/sessions/:sessionId`) with ownership check and cookie cleanup. @keywords nitro, h3, cms, auth, session, revoke, handler */
export declare function createCmsAuthSessionRevokeHandler(options?: CmsNitroAuthHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<ApiCmsAuthSessionRevokeData>>>;