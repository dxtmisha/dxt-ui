// md5:15be6c1a379bba8c03fb4bbcab3ede20 true
type ChartBarSimplePropsToken = {};
/** Props for the ChartBarSimple bar chart component @keywords chart bar simple props data percent minWidth maxQuantity gapWidth width aria */
export type ChartBarSimplePropsBasic = {
    /** Bar items to render @keywords data items list bars */
    data: ChartBarSimpleList;
    /** Render value labels as percentages of the total sum @keywords percent label value isLabelValuePercent */
    isLabelValuePercent?: boolean;
    /** Minimum pixel width per bar before overflow collapses @keywords minWidth min width bar pixels */
    minWidth?: number;
    /** Maximum number of visible bars before overflow collapses @keywords maxQuantity max quantity limit bars */
    maxQuantity?: number;
    /** Horizontal gap in pixels between bars used in width calculation @keywords gapWidth gap spacing pixels */
    gapWidth?: number;
    /** Explicit container width override for SSR or tests @keywords width container size override */
    width?: number;
    /** Accessible label describing the bar chart @keywords ariaLabel accessibility aria label */
    ariaLabel?: string;
};
/** Props accepted by the ChartBarSimple component, combining base props with token props @keywords props ChartBarSimple */
export type ChartBarSimpleProps = ChartBarSimplePropsBasic & ChartBarSimplePropsToken;
/** Default prop values for the ChartBarSimple component @keywords defaults ChartBarSimple minWidth maxQuantity gapWidth */
export declare const defaultsChartBarSimple: {
    minWidth: number;
    maxQuantity: number;
    gapWidth: number;
};