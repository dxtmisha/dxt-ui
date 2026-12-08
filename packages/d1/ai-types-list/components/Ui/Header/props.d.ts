// md5:681ae9e8d8e33743f4b61c10b6953051 true
import { type HeaderPropsBasic } from '@dxtmisha/constructor/Header';
export declare const propsValues: {
  tag: string[];
};
type PropsToken = {
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
};
/** Header component properties. @keywords header, props */
export type HeaderProps = HeaderPropsBasic<IconProps> & PropsToken;
/** Default property values. @keywords header, defaults */
export declare const defaults: Record<never, never>;