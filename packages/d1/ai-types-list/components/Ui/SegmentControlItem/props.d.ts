// md5:f9232d0e2b9b4aa16a3e354d448020c4 true
import { type SegmentControlItemPropsBasic } from '@dxtmisha/constructor/SegmentControlItem';
export declare const propsValues: {
    adaptive: string[];
    container: string[];
    size: string[];
    palette: string[];
    };
/** Available token values for SegmentControlItem adaptive/container/size/palette props. @keywords segment control item props values tokens */
type PropsToken = {
    focus?: boolean;
    open?: boolean;
    selected?: boolean;
    readonly?: boolean;
    disabled?: boolean;
    adaptive?: 'iconAlways' | 'auto' | 'iconSm' | 'iconMd' | 'iconLg' | 'iconXl' | 'icon2xl' | 'fullSm' | 'fullMd' | 'fullLg' | 'fullXl' | 'full2xl';
    container?: 'iconSm' | 'iconMd' | 'iconLg' | 'iconXl' | 'icon2xl' | 'fullSm' | 'fullMd' | 'fullLg' | 'fullXl' | 'full2xl';
    size?: 'sm' | 'md' | 'lg';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming props for SegmentControlItem, combining base item props with visual state tokens. @keywords segment control item props type tokens adaptive container size palette */
export type SegmentControlItemProps = SegmentControlItemPropsBasic<IconProps, BadgeProps, ProgressProps> & PropsToken;
/** Default values for SegmentControlItem props. @keywords segment control item defaults */
export declare const defaults: Record<never, never>;
export {};