// md5:bb3b1d5eaddb36d4f57071df998401b4 true
import type { ConstrHrefProps } from '@dxtmisha/functional';
/** Token properties for Button. @keywords button token props */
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
};
/** Basic properties for the Button component. @keywords button props basic */
export type ButtonPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = LabelProps & EnabledProps & IconTrailingPropsInclude<Icon> & ProgressPropsInclude<Progress> & SkeletonPropsInclude & EventClickProps & ConstrHrefProps & AriaLabelPropsInclude & {
  /** HTML tag for the button container. */
  tag?: 'button' | 'a' | 'span' | string;
  /** HTML type for the button element. */
  type?: 'button' | 'submit' | 'reset' | string;
};
/** Incoming properties for Button. @keywords button props */
export type ButtonProps = ButtonPropsBasic & ButtonPropsToken;
/** Default values for Button properties. @keywords button defaults */
export declare const defaultsButton: {};