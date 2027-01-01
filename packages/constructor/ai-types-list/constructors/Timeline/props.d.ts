// md5:8e64081d93ac46c58dcb8a6dcac38e26 true
import type { ConstrBind } from '@dxtmisha/functional';
type TimelinePropsToken = {
    direction?: 'vertical' | 'horizontal';
    align?: 'start' | 'alternate' | 'end';
    compact?: boolean;
};
/** Basic properties of the Timeline component. @keywords timeline props basic items reverse pending icon */
export type TimelinePropsBasic<Icon extends IconPropsBasic = IconPropsBasic> = AriaLabelPropsInclude & SkeletonPropsInclude & TextLoadingPropsInclude & {
    /** Timeline entries list. @keywords timeline items */
    items?: readonly TimelineItem[];
    /** Reverses item display order. @keywords timeline reverse */
    reverse?: boolean;
    /** Appends a pulsing pending node; string displays a label. @keywords timeline pending */
    pending?: boolean | string;
    /** Additional attributes for embedded Icon components. @keywords timeline icon attrs */
    iconAttrs?: ConstrBind<Icon>;
};
export type TimelineProps = TimelinePropsBasic & TimelinePropsToken;
/** Default values for Timeline properties. @keywords timeline defaults */
export declare const defaultsTimeline: {
    direction: string;
    align: string;
};