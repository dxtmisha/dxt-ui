// md5:73b16656e0579b3e85f7e75ee056fdd1 true
/** Badge token styling and positioning properties. @keywords badge, token, position */
export type BadgePropsToken = {
    selected?: boolean;
    hide?: boolean;
    dot?: boolean;
    overlap?: 'rectangular' | 'circular' | 'static';
    vertical?: 'top' | 'center' | 'bottom';
    horizontal?: 'right' | 'center' | 'left';
};
/** Basic properties for Badge component. @keywords badge, basic, props */
export type BadgePropsBasic<Icon extends IconPropsBasic = IconPropsBasic> = IconPropsInclude<Icon> & LabelNumberProps & AriaLabelPropsInclude & {
    dot?: boolean;
};
/** Complete properties for Badge component combining basic and token props. @keywords badge, props */
export type BadgeProps = BadgePropsBasic & BadgePropsToken;
/** Default positioning properties for Badge. @keywords badge, defaults */
export declare const defaultsBadge: {
    overlap: string;
    vertical: string;
    horizontal: string;
};