// md5:1ba3c27e57d6bc3646bc6e4903b0b288 true
type ChartLegendPropsToken = {};
/** Basic properties of the ChartLegend component. @keywords chart legend props properties */
export type ChartLegendPropsBasic = {
    /** Explicit legend entries overriding injected chart series. @keywords chart legend items entries series */
    items?: readonly ChartLegendItem[];
    /** Accessible label describing the legend list. @keywords chart legend aria label accessibility */
    ariaLabel?: string;
};
/** Incoming properties of the ChartLegend component. @keywords chart legend props properties */
export type ChartLegendProps = ChartLegendPropsBasic & ChartLegendPropsToken;
/** Default values for the ChartLegend component properties. @keywords chart legend defaults */
export declare const defaultsChartLegend: {};
export {};