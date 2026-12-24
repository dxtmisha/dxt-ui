// md5:e0c6aac9befc166f533f6ac7c3b9a30a true
import type { ConstrHrefProps } from '@dxtmicha/functional';
type ButtonPropsToken = {
    focus?: boolean;
    disabled?: boolean;
    selected?: boolean;
    readonly?: boolean;
    adaptive?: 'iconAlways' | 'block' | 'auto';
    container?: boolean;
    inverse?: boolean;
    grid?: boolean;
    textAlign?: 'left' | 'center' | 'right';
    labelDir?: 'ltr' | 'rtl';
};
/** Button base properties with icon, progress, skeleton, click, href, and aria support. @keywords button props base href icon progress skeleton */
export type ButtonPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = LabelProps & EnabledProps & IconTrailingPropsInclude<Icon> & ProgressPropsInclude<Progress> & SkeletonPropsInclude & EventClickProps & ConstrHrefProps & AriaLabelPropsInclude & {
    /** HTML tag for the button container. @keywords button tag html */
    tag?: 'button' | 'a' | 'span' | string;
    /** HTML type for the button element. @keywords button type html */
    type?: 'button' | 'submit' | 'reset' | string;
};
export type ButtonProps = ButtonPropsBasic & ButtonPropsToken;
/** Default Button property values. @keywords button defaults props */
export declare const defaultsButton: {};