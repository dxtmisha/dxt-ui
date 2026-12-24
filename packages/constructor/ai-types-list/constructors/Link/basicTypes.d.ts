// md5:f2e0e7aefc6fff31736589adbeb1bf26 true
import type { ConstrBind } from '@dxtmisha/functional';
/** Component configuration set for Link include. @keywords LinkComponentInclude link include component configuration */
export type LinkComponentInclude = {
    link?: object;
};
/** Props for embedding a Link component inside another component, generic over the Link props type. @keywords LinkPropsInclude link props include linkAttrs bound attributes */
export type LinkPropsInclude<Link extends LinkPropsBasic = LinkPropsBasic> = {
    linkAttrs?: ConstrBind<Link>;
};