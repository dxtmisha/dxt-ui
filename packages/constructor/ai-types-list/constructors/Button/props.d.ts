// md5:fa03236f6bb696e7a3105f7eebf36a91 true
import type { ConstrHrefProps } from '@dxtmisha/functional';
/** Button design token properties. @keywords button, tokens */
export type ButtonPropsToken = {
    focus?: boolean;
    disabled?: boolean;
    selected?: boolean;
    readonly?: boolean;
    adaptive?: 'iconAlways' | 'block' | 'auto';
    container?: boolean;
    inverse?: boolean;
    grid?: boolean;
    textAlign?: 'left' | 'center' | 'right';
};
/** Base properties for the Button component. @keywords button, props, basic */
export type ButtonPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = LabelProps & EnabledProps & IconTrailingPropsInclude<Icon> & ProgressPropsInclude<Progress> & SkeletonPropsInclude & EventClickProps & ConstrHrefProps & AriaLabelPropsInclude & {
    /** HTML tag for the button container. */
    tag?: 'button' | 'a' | 'span' | string;
    /** HTML type for the button element. */
    type?: 'button' | 'submit' | 'reset' | string;
};
/** Complete Button component properties. @keywords button, props */
export type ButtonProps = ButtonPropsBasic & ButtonPropsToken;
/** Default property values for the Button component. @keywords button, defaults */
export declare const defaultsButton: {};