// md5:29d78b191004bcba8b6a13713c2aadc6 true
import type { ConstrHrefProps } from '@dxtmiga/functional';
/** Token properties for Button component. @keywords button tokens props */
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
    textAlign?: 'left' | 'center' | 'right';
    labelDir?: 'ltr' | 'rtl';
};
/** Basic properties for Button component. @keywords button props basic */
export type ButtonPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = LabelProps & EnabledProps & IconTrailingPropsInclude<Icon> & ProgressPropsInclude<Progress> & SkeletonPropsInclude & EventClickProps & ConstrHrefProps & AriaLabelPropsInclude & {
    /** HTML tag for the button container. @keywords tag html */
    tag?: 'button' | 'a' | 'span' | string;
    /** HTML type for the button element. @keywords type html */
    type?: 'button' | 'submit' | 'reset' | string;
};
export type ButtonProps = ButtonPropsBasic & ButtonPropsToken;
/** Default values for Button component properties. @keywords button defaults */
export declare const defaultsButton: {};