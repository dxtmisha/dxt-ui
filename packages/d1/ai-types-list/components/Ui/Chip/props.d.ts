// md5:c2f3f4d4fe7af794cef4c8e7008a6fd2 true
import { type ChipPropsBasic } from '@dxtmisha/constructor/Chip';
/** Allowed property token values for chip styling and layout. @keywords chip, values, props */
export declare const propsValues: {
  adaptive: string[];
  container: string[];
  textAlign: string[];
  size: string[];
  palette: string[];
};
type PropsToken = {
  focus?: boolean;
  disabled?: boolean;
  selected?: boolean;
  readonly?: boolean;
  adaptive?: 'iconAlways' | 'block' | 'auto' | 'iconSm' | 'iconMd' | 'iconLg' | 'iconXl' | 'icon2xl' | 'fullSm' | 'fullMd' | 'fullLg' | 'fullXl' | 'full2xl';
  container?: 'iconSm' | 'iconMd' | 'iconLg' | 'iconXl' | 'icon2xl' | 'fullSm' | 'fullMd' | 'fullLg' | 'fullXl' | 'full2xl';
  inverse?: boolean;
  grid?: boolean;
  textAlign?: 'left' | 'center' | 'right';
  input?: boolean;
  assistive?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  roundedFull?: boolean;
  blur?: boolean;
  palette?: 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black' | 'white';
};
/** Chip component properties contract. @keywords chip, props */
export type ChipProps = ChipPropsBasic<IconProps, ProgressProps> & PropsToken;
/** Default properties for the chip component. @keywords chip, defaults */
export declare const defaults: Record<never, never>;