// md5:3d278efa9d81de6d3a5e84e6ee6796e5 true
type MotionAxisPropsToken = {
    axis?: 'x' | 'y' | 'z';
    direction?: 'next' | 'back' | 'auto';
};
export type MotionAxisPropsBasic = ModelPropsSelected<MotionAxisSelectedValue> & {
    /** Selected element */
    selected?: MotionAxisSelectedValue;
    /** Whether to animate height change */
    animationHeight?: boolean;
    /** Whether elements are in the DOM */
    inDom?: boolean;
    /** List of elements in the DOM for slide */
    inDomSlide?: string[];
};
/** Properties for motion axis component @keywords motion, axis, props */
export type MotionAxisProps = MotionAxisPropsBasic & MotionAxisPropsToken;
/** Default property values for motion axis @keywords motion, axis, defaults */
export declare const defaultsMotionAxis: {
    axis: string;
    direction: string;
};