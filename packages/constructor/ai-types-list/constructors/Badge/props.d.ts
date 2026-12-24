// md5:023856274c795118b22c9b61e99dc845 true
/** Token properties for Badge: selection, visibility, dot mode, inverse colors, and overlap/alignment positions. @keywords badge token props state position */
type BadgePropsToken = {
    selected?: boolean;
    hide?: boolean;
    dot?: boolean;
    inverse?: boolean;
    overlap?: 'rectangular' | 'circular' | 'static';
    vertical?: 'top' | 'center' | 'bottom';
    horizontal?: 'right' | 'center' | 'left';
};
/** Base Badge properties including icon, label/number, aria-label, skeleton, and dot mode. @keywords badge props icon label dot */
export type BadgePropsBasic<Icon extends IconPropsBasic = IconPropsBasic> = IconPropsInclude<Icon> & LabelNumberProps & AriaLabelPropsInclude & SkeletonPropsInclude & {
    dot?: boolean;
};
/** Incoming Badge properties combining base props and token props. @keywords badge props */
export type BadgeProps = BadgePropsBasic & BadgePropsToken;
/** Default Badge property values: overlap, vertical, and horizontal positions. @keywords badge defaults overlap vertical horizontal */
export declare const defaultsBadge: {
    overlap: string;
    vertical: string;
    horizontal: string;
};