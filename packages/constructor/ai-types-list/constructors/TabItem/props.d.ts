// md5:e33911db893ca5e14d853d650aff8cd6 true
type TabItemPropsToken = {
    focus?: boolean;
    open?: boolean;
    selected?: boolean;
    readonly?: boolean;
    disabled?: boolean;
    adaptive?: 'iconAlways' | 'auto';
    container?: boolean;
};
/** Base properties for TabItem, combining label, icon, badge, progress, skeleton, enabled, click, and ARIA props. @keywords tab item props base button link */
export type TabItemPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Badge extends BadgePropsBasic = BadgePropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = LabelProps & IconPropsInclude<Icon> & BadgePropsInclude<Badge> & ProgressPropsInclude<Progress> & SkeletonPropsInclude & EnabledProps & EventClickProps & AriaRolePropsInclude & {
    /** HTML tag for the tab item. @keywords tag html */
    tag?: 'button' | 'a' | 'span' | 'li' | 'div' | string;
    /** Tab index; defaults to -1, set 0 for standalone use. @keywords tabindex focus */
    tabindex?: number | string;
};
/** Incoming properties for TabItem. @keywords tab item props */
export type TabItemProps = TabItemPropsBasic & TabItemPropsToken;
/** Default values for TabItem properties. @keywords tab item defaults */
export declare const defaultsTabItem: {
    role: string;
};