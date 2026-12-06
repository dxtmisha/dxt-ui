// md5:10ec711a6a3b5a145382e4a5571eb4fe true
type SegmentControlPropsToken = {
    divider?: boolean;
};
/** Base properties for the SegmentControl component. @keywords segment control basic props */
export type SegmentControlPropsBasic<SegmentControlItem extends SegmentControlItemPropsBasic = SegmentControlItemPropsBasic, HorizontalScroll extends HorizontalScrollPropsBasic = HorizontalScrollPropsBasic> = TabsNavigationPropsBasic<SegmentControlItem, HorizontalScroll>;
/** Properties for the SegmentControl component. @keywords segment control props */
export type SegmentControlProps = SegmentControlPropsBasic & SegmentControlPropsToken;
/** Default properties for SegmentControl. @keywords segment control defaults */
export declare const defaultsSegmentControl: {
    horizontalScrollAlign: "block";
    horizontalScrollBleed: boolean;
    modelSelected: undefined;
    selected: undefined;
};