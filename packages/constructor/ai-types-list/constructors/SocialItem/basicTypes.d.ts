// md5:a07a3d6485d625953dbc306a567ac57e true
import type { ConstrBind } from '@dxtmisha/functional';

/** Type describing components for nested social items. @keywords socialItemSocialItem */
export type SocialItemComponentInclude = {
    /** SocialItem component. */
    socialItem?: object;
};

/** Type describing properties for nested social items. @keywords socialItemProps list */
export type SocialItemPropsInclude<SocialItemProps extends SocialItemPropsBasic = SocialItemPropsBasic> = {
    /** List of social links. */
    list?: readonly SocialItemProps[];
    /** Shared attributes for the item component. */
    itemAttrs?: ConstrBind<SocialItemProps>;
};