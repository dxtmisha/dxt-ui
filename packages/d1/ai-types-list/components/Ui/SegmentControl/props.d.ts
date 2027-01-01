// md5:2667216c000a34daa3e03c6b42a3b91a true
import { type SegmentControlPropsBasic } from '@dxtmisha/constructor/SegmentControl';
export declare const propsValues: {
    size: string[];
};
type PropsToken = {
    divider?: boolean;
    size?: 'sm' | 'md' | 'lg';
};
/** Incoming properties for SegmentControl, combining base props with token overrides. @keywords segment control props token divider size */
export type SegmentControlProps = SegmentControlPropsBasic<SegmentControlItemProps, HorizontalScrollProps> & PropsToken;
/** Default property values for SegmentControl. @keywords segment control defaults */
export declare const defaults: Record<never, never>;
export {};