// md5:a5cc14a5c4f3ea7f95aaac10be0b4b53 true
type ChartLegendPropsToken = {};
/** Basic properties for the ChartLegend component, including custom legend items and accessible labeling. @keywords ChartLegend props legend items aria label */
export type ChartLegendPropsBasic = TextChartLegendPropsInclude & {
    /** Explicit legend entries that override injected Chart series. */
    items?: readonly ChartLegendItem[];
    /** Accessible label describing the legend list. */
    ariaLabel?: string;
};
export type ChartLegendProps = ChartLegendPropsBasic & ChartLegendPropsToken;
/** Default values for ChartLegend properties. @keywords ChartLegend defaults */
export declare const defaultsChartLegend: {};