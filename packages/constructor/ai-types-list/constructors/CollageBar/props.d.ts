// md5:2c3097c4454254b4ccdef102379f3f3d true
import type { ConstrBind } from '@dxtmisha/functional';

type CollageBarPropsToken = {
  selected?: boolean;
  position?: 'top' | 'bottom' | 'static';
};

/** Base properties for CollageBar component. @keywords collage-bar, props, basic */
export type CollageBarPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic> = LabelProps & DescriptionProps & ButtonPropsInclude<Button> & EventClickProps & {
  /** Button configuration or text */
  button?: string | number | ConstrBind<Button>;
  /** Selected state */
  selected?: boolean;
  /** HTML tag for the container */
  tag?: string;
  /** Icon for the button */
  icon?: IconValue<Icon>;
};

/** CollageBar component properties. @keywords collage-bar, props */
export type CollageBarProps = CollageBarPropsBasic & CollageBarPropsToken;

/** Default property values for CollageBar. @keywords collage-bar, defaults */
export declare const defaultsCollageBar: {
  position: string;
  tag: string;
};