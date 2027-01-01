// md5:6484a6833ac87e49a88a83613443bb48 true
import { type CollageBarPropsBasic } from '@dxtmisha/constructor/CollageBar';
/** Allowed values for properties. @keywords props values options */
export declare const propsValues: {
    textAlign: string[];
    position: string[];
};
type PropsToken = {
    selected?: boolean;
    textAlign?: 'left' | 'center' | 'right';
    position?: 'top' | 'bottom' | 'static';
};
/** Incoming component properties. @keywords props properties collage bar type */
export type CollageBarProps = CollageBarPropsBasic<IconProps, ButtonProps> & PropsToken;
/** Default property values. @keywords defaults values config */
export declare const defaults: Record<never, never>;