// md5:c78bc68b421029f545cf26c0fa7c1009 true
import { type HorizontalScrollPropsBasic } from '@dxtmisha/constructor/HorizontalScroll';

export declare const propsValues: {
    align: string[];
};
type PropsToken = {
    bleed?: boolean;
    align?: 'block' | 'center' | 'left' | 'right';
};
/** Horizontal scroll component properties. @keywords horizontal, scroll, props */
export type HorizontalScrollProps = HorizontalScrollPropsBasic & PropsToken;
/** Default property values. @keywords horizontal, scroll, defaults */
export declare const defaults: Record<never, never>;