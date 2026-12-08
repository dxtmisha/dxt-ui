// md5:5b1b8c9da256e970947ac2dec32cc4e5 true
import { type MaskPropsBasic } from '@dxtmisha/constructor/Mask';

export declare const propsValues: {
  align: string[];
  dir: string[];
};

type PropsToken = {
  visible?: boolean;
  visiblePartly?: boolean;
  align?: 'center' | 'left' | 'right';
  dir?: 'ltr' | 'rtl';
};

/** Input properties for the mask component. @keywords mask, props, token */
export type MaskProps = MaskPropsBasic & PropsToken;

/** Default property values for the mask. @keywords defaults, mask */
export declare const defaults: Record<never, never>;