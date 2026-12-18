// md5:a20cfb51fb2018af8fd636dee94d1208 true
import { type EventHandlerRequest, type EventHandlerWithFetch } from 'nitro/h3';
/** Creates a lazy Nitro catch-all event handler that delegates requests to the CMS H3 router using `useRuntimeConfig().cms`. @keywords nitro h3 cms router handler */
export declare function createCmsHandler(): EventHandlerWithFetch<EventHandlerRequest, unknown>;