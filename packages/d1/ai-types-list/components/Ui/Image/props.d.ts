// md5:c90145ad3805403283a01b01250d3b59 true
import { type ImagePropsBasic } from '@dxtmisha/constructor/Image';

export declare const propsValues: {
  size: string[];
};
type PropsToken = {
  turn?: boolean;
  disabled?: boolean;
  hide?: boolean;
  adaptive?: boolean;
  static?: boolean;
  size?: 'auto' | 'contain' | 'cover';
};
/** Image component properties. @keywords image, props */
export type ImageProps = ImagePropsBasic & PropsToken;
/** Default property values. @keywords image, defaults */
export declare const defaults: Record<never, never>;