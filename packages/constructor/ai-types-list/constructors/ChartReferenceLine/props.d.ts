// md5:31076f64cd776fe5a7771669dfe9f451 true
type ChartReferenceLinePropsToken = {};
/** Basic properties of the ChartReferenceLine component @keywords chart reference line props series data label palette */
export type ChartReferenceLinePropsBasic = ChartScalePropsInclude & {
    name?: string;
    label?: string;
    data?: ChartDataList;
    palette?: string;
    showLabel?: boolean;
};
/** Incoming properties for ChartReferenceLine @keywords chart reference line props */
export type ChartReferenceLineProps = ChartReferenceLinePropsBasic & ChartReferenceLinePropsToken;
/** Default values for ChartReferenceLine properties @keywords chart reference line defaults */
export declare const defaultsChartReferenceLine: {
    isSumX: undefined;
    isSumY: undefined;
    showLabel: boolean;
};