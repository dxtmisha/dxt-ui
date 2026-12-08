// md5:8aad471a56f783a54128d6611938c1a6 true
import { type GridItemPropsBasic } from '@dxtmisha/constructor/GridItem';

/** Available property token values for grid item. @keywords grid, item, values */
export declare const propsValues: {
  base: string[];
  align: string[];
  sm: string[];
  md: string[];
  lg: string[];
  xl: string[];
  xl2: string[];
};

type PropsToken = {
  base?: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12';
  align?: 'center' | 'top' | 'bottom' | 'stretch' | 'baseline' | 'start' | 'end';
  sm?: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12';
  md?: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12';
  lg?: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12';
  xl?: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12';
  xl2?: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12';
};

/** Grid item component properties. @keywords grid, item, props */
export type GridItemProps = GridItemPropsBasic & PropsToken;

/** Default property values for grid item. @keywords grid, item, defaults */
export declare const defaults: Record<never, never>;