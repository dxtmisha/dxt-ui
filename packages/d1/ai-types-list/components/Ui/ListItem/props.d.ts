// md5:79f7e46a5142544102e97a51d3f34cad true
import { type ListItemPropsBasic } from '@dxtmisha/constructor/ListItem';
export declare const propsValues: {
  iconAlign: string[];
  controlPosition: string[];
  fill: never[];
  size: string[];
  palette: string[];
};
type PropsToken = {
  focus?: boolean;
  open?: boolean;
  selectedChild?: boolean;
  readonly?: boolean;
  disabled?: boolean;
  iconTop?: boolean;
  iconAlign?: 'center' | 'edge';
  controlPosition?: 'start' | 'end' | 'autoSm' | 'autoMd' | 'autoLg' | 'autoXl' | 'auto2xl';
  fill?: string | 'custom';
  divider?: boolean;
  size?: 'sm' | 'md' | 'lg';
  dense?: boolean;
  palette?: 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black' | 'white';
};
/** List item component properties. @keywords list, item, props */
export type ListItemProps = ListItemPropsBasic<IconProps, BadgeProps, ProgressProps, CheckboxProps, RadioProps> & PropsToken;
/** Default list item property values. */
export declare const defaults: Record<never, never>;