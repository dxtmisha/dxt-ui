// md5:d4b98a30ec7899e6bcb5a1a7e1f58635 true
import { type SnackbarPropsBasic } from '@dxtmisha/constructor/Snackbar';
export declare const propsValues: {
  limit: string[];
  vertical: string[];
  horizontal: string[];
  origin: string[];
};
type PropsToken = {
  full?: boolean;
  all?: boolean;
  limit?: '1' | '2' | '4' | '6' | '8';
  vertical?: 'top' | 'bottom';
  horizontal?: 'right' | 'left' | 'block';
  origin?: 'topToBottom' | 'bottomToTop' | 'rightToLeft' | 'leftToRight';
};
/** Snackbar component properties. @keywords snackbar, props */
export type SnackbarProps = SnackbarPropsBasic & PropsToken;
/** Default property values. @keywords snackbar, defaults */
export declare const defaults: Record<never, never>;