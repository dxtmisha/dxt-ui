// md5:6117a2476af914c34df5885e229c2a7f true
type ChartSeriesRangePropsToken = {
    areaStyle?: 'tinted' | 'soft' | 'gradient' | 'filled';
    lineStyle?: 'solid' | 'dashed' | 'dotted';
    showBoundaries?: boolean;
};
/** Basic properties for the ChartSeriesRange series component. @keywords chart series range basic props */
export type ChartSeriesRangePropsBasic = ChartScalePropsInclude & {
    /** Unique series identifier. @keywords series id name */
    name?: string;
    /** Display label for legend and tooltip. @keywords label legend tooltip */
    label?: string;
    /** Data points as `[min, max]` range tuples on the value axis. @keywords data range min max */
    data?: ChartDataList;
    /** Design-system palette name. @keywords palette color theme */
    palette?: string;
    /** Curve interpolation for upper and lower band boundaries. @keywords curve interpolation line */
    curve?: ChartLineCurve;
    /** Connect null gaps with continuous band segments instead of splitting. @keywords connectNulls gaps null continuous */
    connectNulls?: boolean;
};
/** Incoming component properties. @keywords ChartSeriesRange props */
export type ChartSeriesRangeProps = ChartSeriesRangePropsBasic & ChartSeriesRangePropsToken;
/** Default values for ChartSeriesRange properties. @keywords defaults ChartSeriesRange */
export declare const defaultsChartSeriesRange: {
    areaStyle: string;
    lineStyle: string;
    curve: string;
};