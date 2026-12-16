// md5:c1c47caa2dd0168cf22e6b0eff4e0434 true
/** Callback executed during layout change update. @keywords flip, layout, callback */
export type MotionFlipCallback = () => Promise<void> | void;
/** Container coordinate origin adjusted for scroll. @keywords flip, origin, scroll */
export type MotionFlipElementOrigin = {
    top: number;
    left: number;
};
export type MotionFlipElementSize = {
    width: number;
    height: number;
};
export type MotionFlipElementSizeRect = {
    top: number;
    left: number;
    width: number;
    height: number;
};
/** Cached CSS custom property names for FLIP item animations. @keywords flip, css, custom-properties, animation */
export type MotionFlipStyleProperties = {
    /** Top offset CSS custom property */
    top: string;
    /** Left offset CSS custom property */
    left: string;
    /** Target width CSS custom property */
    width: string;
    /** Original width CSS custom property */
    widthTo: string;
    /** Target height CSS custom property */
    height: string;
    /** Original height CSS custom property */
    heightTo: string;
};