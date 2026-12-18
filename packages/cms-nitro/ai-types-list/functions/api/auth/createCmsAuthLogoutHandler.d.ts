// md5:054adc864fea3d0f5889430afc2341b4 true
import { type EventHandlerRequest, type EventHandlerWithFetch } from 'nitro/h3';
import { type ApiCmsAuthLogoutData, type CmsApiResponse } from '@dxtmisha/cms-api';
/** Creates a Nitro/H3 POST /auth/logout route handler to revoke the current CMS session and clear HttpOnly cookies. @keywords nitro h3 cms auth logout session cookie handler */
export declare function createCmsAuthLogoutHandler(options?: CmsNitroAuthHandlerOptions): EventHandlerWithFetch<EventHandlerRequest, Promise<CmsApiResponse<ApiCmsAuthLogoutData>>>;