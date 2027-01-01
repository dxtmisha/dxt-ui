// md5:1e84b56ada7e35b1a0dc3a6f409f799c true
/** Available property values. @keywords propsValues, values, axisVisibility, size */
export declare const propsValues: {
    axisVisibility: string[];
    size: string[];
};
type PropsToken = {
    compact?: boolean;
    disabled?: boolean;
    auto?: boolean;
    axisVisibility?: 'all' | 'x' | 'y' | 'none';
    size?: 'sm' | 'md' | 'lg';
};
/** Incoming properties for Chart component. @keywords ChartProps, props, incoming, properties, Chart */
export type ChartProps = ChartPropsBasic<ChartAxisProps, ChartGridProps, ChartLegendProps, ChartReferenceLineProps, ChartSeriesBarProps, ChartSeriesLineProps, ChartTooltipProps, ChartSeriesScatterProps, ChartSeriesRangeProps, ChartSeriesHeatmapProps, ChartSeriesLollipopProps, ChartSeriesCandlestickProps, ChartSeriesBoxplotProps, ChartSeriesWaterfallProps> & PropsToken;
/** Default values for Chart component properties. @keywords defaults, default, properties, Chart */
export declare const defaults: Record<never, never>;