// md5:436f01c6dcd653b03026fcd82fd4069e true
/** Token properties controlling Badge appearance and placement. @keywords badge token props overlap vertical horizontal dot hide selected */
type BadgePropsToken = {
    selected?: boolean;
    hide?: boolean;
    dot?: boolean;
    overlap?: 'rectangular' | 'circular' | 'static';
    vertical?: 'top' | 'center' | 'bottom';
    horizontal?: 'right' | 'center' | 'left';
};
/** Basic properties of the Badge component. @keywords badge props basic label icon skeleton */
export type BadgePropsBasic<Icon extends IconPropsBasic = IconPropsBasic> = IconPropsInclude<Icon> & LabelNumberProps & AriaLabelPropsInclude & SkeletonPropsInclude & {
    /** Show badge as a dot. @keywords badge dot indicator */
    dot?: boolean;
};
/** Incoming properties of the Badge component. @keywords badge props input */
export type BadgeProps = BadgePropsBasic & BadgePropsToken;
/** Default token values for Badge. @keywords badge defaults */
export declare const defaultsBadge: {
    overlap: string;
    vertical: string;
    horizontal: string;
};