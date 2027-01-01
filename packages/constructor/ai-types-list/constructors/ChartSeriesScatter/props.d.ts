// md5:c5610c136c2f605d2a9fa35fe557a532 true
type ChartSeriesScatterPropsToken = {
    pointStyle?: 'filled' | 'tinted' | 'outlined';
    shape?: 'circle' | 'square' | 'diamond' | 'triangle';
    coloredLabel?: boolean;
};
/** Basic properties for ChartSeriesScatter. @keywords chart series scatter basic props */
export type ChartSeriesScatterPropsBasic = ChartScalePropsInclude & {
    /** Unique series identifier. */
    name?: string;
    /** Series display label for legend and tooltip. */
    label?: string;
    /** Series data points, standalone or slot-registered. */
    data?: ChartDataList;
    /** Design-system palette name. */
    palette?: string;
    /** Value label visibility mode. */
    labelVisibility?: ChartVisibilityMode;
    /** Explicit focused point index. */
    focusIndex?: number;
    /** Default marker diameter in pixels when points omit size. */
    pointSize?: number;
    /** Minimum bubble diameter in pixels when scaling point size. */
    minPointSize?: number;
    /** Maximum bubble diameter in pixels when scaling point size. */
    maxPointSize?: number;
    /** Show ordinary-least-squares linear regression trend line across valid points. */
    showTrendLine?: boolean;
};
/** Incoming properties for ChartSeriesScatter. @keywords chart series scatter props */
export type ChartSeriesScatterProps = ChartSeriesScatterPropsBasic & ChartSeriesScatterPropsToken;
/** Default values for ChartSeriesScatter properties. @keywords chart series scatter defaults */
export declare const defaultsChartSeriesScatter: {
    pointStyle: string;
    shape: string;
    pointSize: number;
    minPointSize: number;
    maxPointSize: number;
};