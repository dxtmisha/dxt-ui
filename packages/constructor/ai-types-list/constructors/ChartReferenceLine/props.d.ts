// md5:cc2a0e07e83bf3cd082bbb2a06e49551 true
type ChartReferenceLinePropsToken = {
    lineStyle?: 'solid' | 'dashed' | 'dotted';
};
/** Basic properties of the ChartReferenceLine component. @keywords ChartReferenceLine props basic reference line */
export type ChartReferenceLinePropsBasic = ChartScalePropsInclude & {
    /** Unique series identifier. @keywords name series id */
    name?: string;
    /** Display label. @keywords label series text */
    label?: string;
    /** Guideline data points. @keywords data points reference */
    data?: ChartDataList;
    /** Design-system palette name. @keywords palette color scheme */
    palette?: string;
    /** Show angled badge labels. @keywords showLabel badge label */
    showLabel?: boolean;
};
/** Incoming ChartReferenceLine properties. @keywords ChartReferenceLine props */
export type ChartReferenceLineProps = ChartReferenceLinePropsBasic & ChartReferenceLinePropsToken;
/** Default property values for ChartReferenceLine. @keywords defaults ChartReferenceLine */
export declare const defaultsChartReferenceLine: {
    lineStyle: string;
    stackedX: undefined;
    stackedY: undefined;
    showLabel: boolean;
};