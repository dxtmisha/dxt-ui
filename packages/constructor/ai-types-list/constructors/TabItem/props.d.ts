// md5:f42f95037eeec12ee534ef56bb63ffd2 true
type TabItemPropsToken = {
    focus?: boolean;
    open?: boolean;
    selected?: boolean;
    readonly?: boolean;
    disabled?: boolean;
    adaptive?: 'iconAlways' | 'auto';
    container?: boolean;
};
/** Basic properties for TabItem component. @keywords tab, item, props */
export type TabItemPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Badge extends BadgePropsBasic = BadgePropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = LabelProps & IconPropsInclude<Icon> & BadgePropsInclude<Badge> & ProgressPropsInclude<Progress> & SkeletonPropsInclude & EnabledProps & EventClickProps & AriaRolePropsInclude & {
    tag?: 'button' | 'a' | 'span' | 'li' | 'div' | string;
};
/** Complete TabItem component properties. @keywords tab, item, props */
export type TabItemProps = TabItemPropsBasic & TabItemPropsToken;
/** Default property values for TabItem. @keywords tab, item, defaults */
export declare const defaultsTabItem: {
    role: string;
};