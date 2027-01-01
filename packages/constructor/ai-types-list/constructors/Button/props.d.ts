// md5:9aa16a189018b578c99c1a637da12ed7 true
/** Token properties for the Button component. @keywords button tokens focus disabled selected readonly adaptive container inverse grid textAlign labelDir */
type ButtonPropsToken = {
    focus?: boolean;
    disabled?: boolean;
    selected?: boolean;
    readonly?: boolean;
    adaptive?: 'iconAlways' | 'block' | 'auto';
    container?: boolean;
    inverse?: boolean;
    inverseContrast?: boolean;
    grid?: boolean;
    textAlign?: 'left' | 'center' | 'right' | 'between';
    labelDir?: 'ltr' | 'rtl';
};
/** Basic properties of the Button component, combining label, enabled, icon, progress, skeleton, click, href and aria props. @keywords button props basic href icon progress skeleton aria label tag type */
export type ButtonPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = LabelProps & EnabledProps & IconTrailingPropsInclude<Icon> & ProgressPropsInclude<Progress> & SkeletonPropsInclude & EventClickProps & ConstrHrefProps & AriaLabelPropsInclude & {
    /** HTML tag used for the button container. */
    tag?: 'button' | 'a' | 'span' | string;
    /** HTML type attribute of the button element. */
    type?: 'button' | 'submit' | 'reset' | string;
};
/** Incoming properties of the Button component (basic properties merged with token properties). @keywords button props incoming */
export type ButtonProps = ButtonPropsBasic & ButtonPropsToken;
/** Default values for Button properties. @keywords button defaults */
export declare const defaultsButton: {};