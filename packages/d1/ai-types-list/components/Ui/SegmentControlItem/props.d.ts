// md5:498250410279a47a4c587eb7993c5907 true
import { type SegmentControlItemPropsBasic } from '@dxtmisha/constructor/SegmentControlItem';

export declare const propsValues: {
    adaptive: string[];
    container: string[];
    palette: string[];
};

type PropsToken = {
    focus?: boolean;
    open?: boolean;
    selected?: boolean;
    readonly?: boolean;
    disabled?: boolean;
    adaptive?: 'iconAlways' | 'auto' | 'iconSm' | 'iconMd' | 'iconLg' | 'iconXl' | 'icon2xl' | 'fullSm' | 'fullMd' | 'fullLg' | 'fullXl' | 'full2xl';
    container?: 'iconSm' | 'iconMd' | 'iconLg' | 'iconXl' | 'icon2xl' | 'fullSm' | 'fullMd' | 'fullLg' | 'fullXl' | 'full2xl';
    palette?: 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black' | 'white';
};

/** Segment control item component properties. @keywords segment, control, item, props */
export type SegmentControlItemProps = SegmentControlItemPropsBasic<IconProps, BadgeProps, ProgressProps> & PropsToken;

/** Default values for segment control item properties. @keywords defaults, segment, control */
export declare const defaults: object;