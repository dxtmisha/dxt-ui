// md5:75cea469fa320900a13ea110cc8d7767 true
type SegmentControlPropsToken = {
    divider?: boolean;
};
/** Base properties for SegmentControl. @keywords segment, control, tabs, navigation, props */
export type SegmentControlPropsBasic<SegmentControlItem extends SegmentControlItemPropsBasic = SegmentControlItemPropsBasic, HorizontalScroll extends HorizontalScrollPropsBasic = HorizontalScrollPropsBasic> = TabsNavigationPropsBasic<SegmentControlItem, HorizontalScroll>;
export type SegmentControlProps = SegmentControlPropsBasic & SegmentControlPropsToken;
/** Default property values for SegmentControl. @keywords segment, control, defaults */
export declare const defaultsSegmentControl: {
    horizontalScrollAlign: "block";
    horizontalScrollBleed: boolean;
};