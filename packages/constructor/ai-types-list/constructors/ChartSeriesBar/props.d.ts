// md5:4c3a82887af4afa8ca9a0066e14b47c9 true
/** Design token properties for ChartSeriesBar styling. @keywords ChartSeriesBar token barStyle */
type ChartSeriesBarPropsToken = {
    barStyle?: 'filled' | 'tinted' | 'gradient';
    coloredLabel?: boolean;
    showConnectors?: boolean;
    overlaid?: boolean;
    floating?: boolean;
    showTrack?: boolean;
};
/** Base properties for ChartSeriesBar. @keywords ChartSeriesBar props */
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
    labelVisibility?: ChartVisibilityMode;
    /** Focused point index override. */
    focusIndex?: number;
};
/** Incoming properties for ChartSeriesBar. @keywords ChartSeriesBar props */
export type ChartSeriesBarProps = ChartSeriesBarPropsBasic & ChartSeriesBarPropsToken;
/** Default values for ChartSeriesBar properties. @keywords ChartSeriesBar defaults */
export declare const defaultsChartSeriesBar: {
    barStyle: string;
    coloredLabel: boolean;
    stackedX: undefined;
    stackedY: undefined;
};