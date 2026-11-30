// md5:e249dda1d7e539e0471bfb4ff94fc551 true
type NavigationItemPropsToken = {
    focus?: boolean;
    open?: boolean;
    selectedChild?: boolean;
    readonly?: boolean;
    disabled?: boolean;
    iconTop?: boolean;
    iconAlign?: 'center' | 'edge';
    controlPosition?: 'start' | 'end';
    fill?: string | 'custom';
    divider?: boolean;
};
/** Basic properties for NavigationItem component. @keywords navigation, item, props */
export type NavigationItemPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Badge extends BadgePropsBasic = BadgePropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic, Checkbox extends CheckboxPropsBasic = CheckboxPropsBasic, Radio extends RadioPropsBasic = RadioPropsBasic> = ListItemPropsBasic<Icon, Badge, Progress, Checkbox, Radio>;
/** Incoming properties for NavigationItem component. @keywords navigation, item, props */
export type NavigationItemProps = NavigationItemPropsBasic & NavigationItemPropsToken;
/** Default property values for NavigationItem. @keywords navigation, item, defaults */
export declare const defaultsNavigationItem: NavigationItemProps;