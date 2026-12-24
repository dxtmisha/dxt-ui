// md5:5a84eb986d3973c2ad3842fa7136e456 true
import { type BadgePropsBasic } from '@dxtmisha/constructor/Badge';
export declare const propsValues: {
  overlap: string[];
  vertical: string[];
  horizontal: string[];
  size: string[];
  palette: string[];
};
type PropsToken = {
  selected?: boolean;
  hide?: boolean;
  dot?: boolean;
  inverse?: boolean;
  overlap?: 'rectangular' | 'circular' | 'static';
  vertical?: 'top' | 'center' | 'bottom';
  horizontal?: 'right' | 'center' | 'left';
  primary?: boolean;
  secondary?: boolean;
  outline?: boolean;
  size?: 'sm' | 'md' | 'lg';
  blur?: boolean;
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming badge properties combined with design tokens. @keywords badge props token */
export type BadgeProps = BadgePropsBasic<IconProps> & PropsToken;
/** Default property values. @keywords badge defaults */
export declare const defaults: Record<never, never>;