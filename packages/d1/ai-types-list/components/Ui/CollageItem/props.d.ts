// md5:36300d702cfc77cccaf74e1d1b2eb7d2 true
import { type CollageItemPropsBasic } from '@dxtmisha/constructor/CollageItem';
/** Available property values for collage item. @keywords collage, item, props, values */
export declare const propsValues: {
    span: string[];
};
type PropsToken = {
    compact?: boolean;
    focus?: boolean;
    selected?: boolean;
    span?: 'standard' | 'banner' | 'huge' | 'large' | 'tall' | 'wide';
};
/** Collage item component properties. @keywords collage, item, props */
export type CollageItemProps = CollageItemPropsBasic<IconProps, ImageProps, CollageBarProps> & PropsToken;
/** Default property values. @keywords collage, item, defaults */
export declare const defaults: Record<never, never>;