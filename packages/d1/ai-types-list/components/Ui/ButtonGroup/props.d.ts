// md5:0f3c945c287c9d47db16783740b5ba75 true
import { type ButtonGroupPropsBasic } from '@dxtmisha/constructor/ButtonGroup';
export declare const propsValues: {
    orientation: string[];
};
type PropsToken = {
    orientation?: 'horizontal' | 'vertical';
    wrap?: boolean;
};
/** Button group component properties. @keywords button, group, props */
export type ButtonGroupProps = ButtonGroupPropsBasic<ButtonProps> & PropsToken;
/** Default property values. @keywords defaults */
export declare const defaults: Record<never, never>;