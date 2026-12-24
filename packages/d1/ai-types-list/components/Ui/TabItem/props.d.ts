// md5:1d5aa86006f7ed3b4d3b86e01316838b true
import { type TabItemPropsBasic } from '@dxtmisha/constructor/TabItem';
/** Allowed values for TabItem adaptive, container, and palette props. @keywords TabItem propsValues adaptive container palette */
export declare const propsValues: { adaptive: string[]; container: string[]; palette: string[]; };
/** Token-based state and style properties for TabItem. @keywords TabItem PropsToken focus open selected readonly disabled adaptive container palette */
type PropsToken = {
    focus?: boolean;
    open?: boolean;
    selected?: boolean;
    readonly?: boolean;
    disabled?: boolean;
    adaptive?: 'iconAlways' | 'auto' | 'iconSm' | 'iconMd' | 'iconLg' | 'iconXl' | 'icon2xl' | 'fullSm' | 'fullMd' | 'fullLg' | 'fullXl' | 'full2xl';
    container?: 'iconSm' | 'iconMd' | 'iconLg' | 'iconXl' | 'icon2xl' | 'fullSm' | 'fullMd' | 'fullLg' | 'fullXl' | 'full2xl';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Props for TabItem component, combining base props with token-based states and styles. @keywords TabItem props tokens adaptive container palette */
export type TabItemProps = TabItemPropsBasic<IconProps, BadgeProps, ProgressProps> & PropsToken;
/** Default prop values for TabItem. @keywords TabItem defaults */
export declare const defaults: Record<never, never>;