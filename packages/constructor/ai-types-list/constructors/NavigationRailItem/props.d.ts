// md5:47c5230849df29bd656d79a44a3fea82 true
/** Token properties for NavigationRailItem. @keywords navigation-rail, token, state */
export type NavigationRailItemPropsToken = {
    focus?: boolean;
    open?: boolean;
    selectedChild?: boolean;
    readonly?: boolean;
    disabled?: boolean;
    divider?: boolean;
};
/** Base properties for NavigationRailItem component. @keywords navigation-rail, item, props */
export type NavigationRailItemPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Badge extends BadgePropsBasic = BadgePropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = LabelProps & IconPropsInclude<Icon> & BadgePropsInclude<Badge> & ProgressPropsInclude<Progress> & SkeletonPropsInclude & EnabledProps & EventClickProps & AriaRolePropsInclude & {
    /** Target URL for link navigation. */
    href?: string;
    /** HTML tag used to render the item element. */
    tag?: 'button' | 'a' | 'span' | 'li' | 'div' | string;
    /** Whether to render a divider. */
    divider?: boolean;
    /** Selection indicator style. */
    selectionStyle?: 'radio' | 'checkbox' | 'checkmark' | 'none';
    /** Tab index for keyboard navigation. */
    tabindex?: number | string;
    /** Item type identifier. */
    type?: string;
    /** Parent item identifier. */
    parent?: string;
    /** Identifier of the parent list. */
    listId?: number;
};
/** Complete properties for NavigationRailItem component. @keywords navigation-rail, item, props */
export type NavigationRailItemProps = NavigationRailItemPropsBasic & NavigationRailItemPropsToken;
/** Default property values for NavigationRailItem. @keywords navigation-rail, defaults */
export declare const defaultsNavigationRailItem: {
    tabindex: string;
    role: string;
};