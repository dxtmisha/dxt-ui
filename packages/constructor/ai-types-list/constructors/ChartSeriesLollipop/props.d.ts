// md5:be9ba9fca56fadc20d1c3d76f95abfa9 true
type ChartSeriesLollipopPropsToken = {
    pointStyle?: 'filled' | 'tinted' | 'outlined';
    coloredLabel?: boolean;
};
/** Basic ChartSeriesLollipop properties. @keywords chart series lollipop props basic */
export type ChartSeriesLollipopPropsBasic = ChartScalePropsInclude & {
    /** Unique series identifier. @keywords name series id */
    name?: string;
    /** Series display label for legend and tooltip. @keywords label legend tooltip */
    label?: string;
    /** Series data points: scalar for lollipop, `[min, max]` tuple for dumbbell. @keywords data points series */
    data?: ChartDataList;
    /** Design-system palette name. @keywords palette design system */
    palette?: string;
    /** Value label visibility mode. @keywords label visibility mode */
    labelVisibility?: ChartVisibilityMode;
    /** Explicit focused item index. @keywords focus index */
    focusIndex?: number;
    /** Endpoint circle marker diameter in pixels. @keywords point size marker */
    pointSize?: number;
    /** Stem stroke thickness in CSS pixels. @keywords stem width stroke */
    stemWidth?: number;
};
/** Incoming ChartSeriesLollipop properties. @keywords chart series lollipop props */
export type ChartSeriesLollipopProps = ChartSeriesLollipopPropsBasic & ChartSeriesLollipopPropsToken;
/** Default ChartSeriesLollipop property values. @keywords defaults chart series lollipop */
export declare const defaultsChartSeriesLollipop: {
    pointStyle: string;
    pointSize: number;
    stemWidth: number;
};
export {};