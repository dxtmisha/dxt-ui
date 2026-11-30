// md5:be0b116e2ddd3a739bbf3734f973126b true
type SegmentControlItemPropsToken = {
    focus?: boolean;
    open?: boolean;
    selected?: boolean;
    readonly?: boolean;
    disabled?: boolean;
    adaptive?: 'iconAlways' | 'auto';
    container?: boolean;
};
export type SegmentControlItemPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Badge extends BadgePropsBasic = BadgePropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = TabItemPropsBasic<Icon, Badge, Progress>;
export type SegmentControlItemProps = SegmentControlItemPropsBasic & SegmentControlItemPropsToken;
/** Default properties for SegmentControlItem component @keywords segment, control, item, defaults */
export declare const defaultsSegmentControlItem: {
    role: string;
};