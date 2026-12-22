// md5:e8ceee3dc118d62716110d6b0850772e true
type RipplePropsToken = {};
/** Basic Ripple component properties. @keywords ripple props basic disabled */
export type RipplePropsBasic = {
    /** Whether the ripple effect is disabled. @keywords ripple disabled */
    disabled?: boolean;
};
/** Incoming Ripple component properties. @keywords ripple props */
export type RippleProps = RipplePropsBasic & RipplePropsToken;
/** Default values for Ripple component properties. @keywords ripple defaults */
export declare const defaultsRipple: {};