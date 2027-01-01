// md5:815312281e7786c48512243fc7d80ff2 true
type ChartSeriesWaterfallPropsToken = {
    barStyle?: 'filled' | 'tinted' | 'gradient';
    coloredLabel?: boolean;
};
/** Basic properties for the ChartSeriesWaterfall component. @keywords chart series waterfall basic props */
export type ChartSeriesWaterfallPropsBasic = ChartScalePropsInclude & {
    /** Unique series identifier. @keywords name series id */
    name?: string;
    /** Display label for legend and tooltip. @keywords label legend tooltip */
    label?: string;
    /** Sequential delta points; set `isTotal: true` for subtotal/total bars. @keywords data delta points total */
    data?: ChartDataList;
    /** Design-system palette name. @keywords palette color */
    palette?: string;
    /** Palette override for positive delta bars. @keywords palette positive */
    palettePositive?: string;
    /** Palette override for negative delta bars. @keywords palette negative */
    paletteNegative?: string;
    /** Palette override for total/subtotal bars. @keywords palette total */
    paletteTotal?: string;
    /** Value label visibility mode. @keywords label visibility */
    labelVisibility?: ChartVisibilityMode;
    /** Explicit focused bar index. @keywords focus index */
    focusIndex?: number;
    /** Maximum bar thickness in CSS pixels. @keywords max size thickness bar */
    maxSize?: number;
    /** Bar corner radius in CSS pixels. @keywords border radius bar */
    borderRadius?: number;
    /** Show dashed bridge connectors between consecutive bars. @keywords connectors bridge dashed */
    showConnectors?: boolean;
};
export type ChartSeriesWaterfallProps = ChartSeriesWaterfallPropsBasic & ChartSeriesWaterfallPropsToken;
/** Default property values for ChartSeriesWaterfall. @keywords chart series waterfall defaults */
export declare const defaultsChartSeriesWaterfall: {
    barStyle: string;
    maxSize: number;
    borderRadius: number;
    showConnectors: boolean;
};