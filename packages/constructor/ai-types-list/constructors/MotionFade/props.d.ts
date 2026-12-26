// md5:6ba402804f41698cbfc275b711b7e1cb true
type MotionFadePropsToken = {};
/** Basic properties for MotionFade @keywords motion fade props basic */
export type MotionFadePropsBasic = ModelPropsSelected<MotionFadeSelectedValue> & {
    /** Selected slide @keywords selected slide */
    selected?: MotionFadeSelectedValue;
    /** Whether to animate the size change @keywords animationSize animation size */
    animationSize?: boolean;
    /** Whether all slides stay in the DOM @keywords inDom DOM slides */
    inDom?: boolean;
    /** List of slides that stay in the DOM @keywords inDomSlide DOM slides list */
    inDomSlide?: string[];
};
/** Type describing incoming properties @keywords motion fade props type incoming */
export type MotionFadeProps = MotionFadePropsBasic & MotionFadePropsToken;
/** Default value for property @keywords defaults motion fade */
export declare const defaultsMotionFade: {};