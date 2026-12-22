// md5:52595b1d702a0f6535c3e67ae2df553e true
/** Arrow position options. @keywords arrow position placement */
type ArrowPropsToken = {
    position?: 'auto' | 'top' | 'bottom' | 'left' | 'right';
};
/** Basic arrow component properties. @keywords arrow props basic */
export type ArrowPropsBasic = {
    /** Target HTML element or CSS selector the arrow points to. @keywords arrow target element selector */
    elementTarget?: HTMLElement | string;
};
/** Arrow component incoming properties. @keywords arrow props properties */
export type ArrowProps = ArrowPropsBasic & ArrowPropsToken;
/** Default arrow property values. @keywords arrow defaults default values */
export declare const defaultsArrow: {
    position: string;
};