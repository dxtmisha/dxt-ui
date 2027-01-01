// md5:fdb794d89c0815419f14c17025d7bf25 true
type ChartSeriesBoxplotPropsToken = {
    boxStyle?: 'tinted' | 'filled' | 'outlined';
};
/** Basic properties for ChartSeriesBoxplot series. @keywords chart series boxplot props basic */
export type ChartSeriesBoxplotPropsBasic = ChartScalePropsInclude & {
    /** Unique series identifier. @keywords name series id */
    name?: string;
    /** Series display label for legend and tooltip. @keywords label legend tooltip */
    label?: string;
    /** Statistical data points with `min`, `q1`, `median`, `q3`, `max`, and optional `outliers`. @keywords data boxplot statistics */
    data?: ChartDataList;
    /** Design-system palette name. @keywords palette color */
    palette?: string;
    /** Explicit focused box index. @keywords focus index highlight */
    focusIndex?: number;
    /** Maximum IQR box thickness in CSS pixels. @keywords size width box */
    maxSize?: number;
    /** Corner radius of IQR box in CSS pixels. @keywords radius corner box */
    borderRadius?: number;
    /** Whisker and outline stroke width in CSS pixels. @keywords stroke width line */
    strokeWidth?: number;
    /** Whether to render outlier points beyond whiskers. @keywords outliers points */
    showOutliers?: boolean;
};
/** Combined ChartSeriesBoxplot properties including design tokens. @keywords chart series boxplot props */
export type ChartSeriesBoxplotProps = ChartSeriesBoxplotPropsBasic & ChartSeriesBoxplotPropsToken;
/** Default values for ChartSeriesBoxplot properties. @keywords chart series boxplot defaults */
export declare const defaultsChartSeriesBoxplot: {
    boxStyle: string;
    maxSize: number;
    borderRadius: number;
    strokeWidth: number;
    showOutliers: boolean;
};