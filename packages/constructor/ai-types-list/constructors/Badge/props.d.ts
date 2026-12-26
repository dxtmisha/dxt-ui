// md5:d0c36153c21b6fd65d35a9f7e73598f1 true
type BadgePropsToken = {
    selected?: boolean;
    hide?: boolean;
    dot?: boolean;
    inverse?: boolean;
    inverseContrast?: boolean;
    overlap?: 'rectangular' | 'circular' | 'static';
    vertical?: 'top' | 'center' | 'bottom';
    horizontal?: 'right' | 'center' | 'left';
};
/** Basic Badge component properties with optional icon support. @keywords badge props basic icon */
export type BadgePropsBasic<Icon extends IconPropsBasic = IconPropsBasic> = IconPropsInclude<Icon> & LabelNumberProps & AriaLabelPropsInclude & SkeletonPropsInclude & {
    /** Show as dot. @keywords badge dot display */
    dot?: boolean;
};
export type BadgeProps = BadgePropsBasic & BadgePropsToken;
/** Default values for Badge token properties. @keywords badge defaults token */
export declare const defaultsBadge: {
    overlap: string;
    vertical: string;
    horizontal: string;
};