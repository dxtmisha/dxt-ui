// md5:3a2440c513114de1facd783bb4718d70 true
import { type GridPropsBasic } from '@dxtmisha/constructor/Grid';
export declare const propsValues: {
  align: string[];
};
type PropsToken = {
  align?: 'center' | 'top' | 'bottom' | 'stretch' | 'baseline' | 'start' | 'end';
};
/** Grid component properties. @keywords grid, props */
export type GridProps = GridPropsBasic & PropsToken;
/** Default property values. @keywords grid, defaults */
export declare const defaults: Record<never, never>;