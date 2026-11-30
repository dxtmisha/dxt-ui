// md5:8992849f9f8ae6165515c35ebccbb84f true
type NavigationListPropsToken = {
    axis?: 'x' | 'y';
    divider?: boolean;
};
/** Basic properties for NavigationList component. @keywords navigation, list, props */
export type NavigationListPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, NavigationItem extends NavigationItemPropsBasic = NavigationItemPropsBasic, Input extends InputPropsBasic = InputPropsBasic> = ListPropsBasic<Icon, NavigationItem, Input>;
/** NavigationList component properties. @keywords navigation, list, props */
export type NavigationListProps = NavigationListPropsBasic & NavigationListPropsToken;
/** Default values for NavigationList properties. @keywords navigation, list, defaults */
export declare const defaultsNavigationList: NavigationListProps;