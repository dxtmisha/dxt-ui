// md5:26f31d366012102f9cc70810afa8576d true
import { type ArrowPropsBasic } from '@dxtmisha/constructor/Arrow';

export declare const propsValues: {
    position: string[];
    size: string[];
};

type PropsToken = {
    position?: 'auto' | 'top' | 'bottom' | 'left' | 'right';
    size?: 'sm' | 'md' | 'lg';
};

/** Arrow component properties. @keywords arrow, props */
export type ArrowProps = ArrowPropsBasic & PropsToken;

/** Default property values. @keywords arrow, defaults */
export declare const defaults: Record<never, never>;