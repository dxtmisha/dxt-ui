// md5:027e569c24186c49298595432a8f23a1 true
type ChartSeriesBarPropsToken = {
    variant?: 'solid' | 'onsubtle';
    isStacked?: boolean;
    groupBar?: boolean;
    parry?: boolean;
};
/** Basic props for ChartSeriesBar; extends scale props and supports series data, palette, labels, stacking. @keywords ChartSeriesBar chart series bar data palette label stacked */
export type ChartSeriesBarPropsBasic = ChartScalePropsInclude & {
    /** Unique series identifier. */
    name?: string;
    /** Human-readable series label for legend and tooltip. */
    label?: string;
    /** Series data points; falls back to injected Chart series when omitted. */
    data?: ChartDataList;
    /** Design-system palette name. */
    palette?: string;
    /** Maximum bar thickness (CSS length or pixels). */
    maxSize?: string | number;
    /** Value label visibility mode. */
    showLabel?: ChartShowMode;
    /** Whether bar labels inherit series color. */
    colorLabel?: boolean;
    /** Focused point index override. */
    focusIndex?: number;
};
/** Incoming properties for ChartSeriesBar. @keywords ChartSeriesBar props */
export type ChartSeriesBarProps = ChartSeriesBarPropsBasic & ChartSeriesBarPropsToken;
/** Default ChartSeriesBar property values. @keywords ChartSeriesBar defaults */
export declare const defaultsChartSeriesBar: {
    variant: string;
    isSumX: undefined;
    isSumY: undefined;
    colorLabel: boolean;
    maxSize: string;
};