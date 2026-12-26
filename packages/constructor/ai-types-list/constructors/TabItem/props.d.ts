// md5:1d8f7fc35976f4ee62c1305b96848eab true
type TabItemPropsToken = {
    focus?: boolean;
    open?: boolean;
    selected?: boolean;
    readonly?: boolean;
    disabled?: boolean;
    adaptive?: 'iconAlways' | 'auto';
    container?: boolean;
};
/** Basic properties for TabItem component. @keywords TabItem props basic */
export type TabItemPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Badge extends BadgePropsBasic = BadgePropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = LabelProps & IconTrailingPropsInclude<Icon> & BadgePropsInclude<Badge> & ProgressPropsInclude<Progress> & SkeletonPropsInclude & EnabledProps & EventClickProps & AriaRolePropsInclude & {
    /** HTML tag for tab item. @keywords TabItem tag html */
    tag?: 'button' | 'a' | 'span' | 'li' | 'div' | string;
    /** Tab index of element; defaults to -1, set 0 for standalone item. @keywords TabItem tabindex */
    tabindex?: number | string;
};
/** Incoming properties for TabItem component. @keywords TabItem props */
export type TabItemProps = TabItemPropsBasic & TabItemPropsToken;
/** Default values for TabItem properties. @keywords TabItem defaults */
export declare const defaultsTabItem: {
    role: string;
};