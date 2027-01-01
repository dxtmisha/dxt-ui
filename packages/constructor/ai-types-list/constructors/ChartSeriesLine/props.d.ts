// md5:53b31a11a83d662dbe96e7e5fca9b0e0 true
/** Design token properties for chart series line. @keywords chart series line design token */
type ChartSeriesLinePropsToken = {
    areaStyle?: 'none' | 'gradient' | 'soft' | 'tinted' | 'filled';
    lineSize?: 'sm' | 'md' | 'lg' | 'xl';
    lineStyle?: 'solid' | 'dashed' | 'dotted';
    mutedStroke?: boolean;
    curve?: 'smooth' | 'linear' | 'step' | 'stepBefore' | 'stepAfter';
};
/** Basic properties for the ChartSeriesLine component. @keywords chart series line props */
export type ChartSeriesLinePropsBasic = ChartScalePropsInclude & {
    /** Unique series identifier. @keywords series name id */
    name?: string;
    /** Human-readable series label for legend and tooltip. @keywords series label legend tooltip */
    label?: string;
    /** Series data points; falls back to injected Chart series when omitted. @keywords data points series */
    data?: ChartDataList;
    /** Design-system palette name. @keywords palette color */
    palette?: string;
    /** Start and end palette names for gradient stroke. @keywords palette gradient stroke */
    paletteGradient?: readonly [string, string];
    /** Render the line stroke path. @keywords line stroke show */
    showLine?: boolean;
    /** Connect adjacent valid points across null gaps instead of breaking the line. @keywords connect nulls line */
    connectNulls?: boolean;
    /** Point visibility mode. @keywords point visibility mode */
    pointVisibility?: ChartVisibilityMode;
    /** Value label visibility mode. @keywords label visibility mode */
    labelVisibility?: ChartVisibilityMode;
    /** Focused point index override. @keywords focus index point */
    focusIndex?: number;
    /** Baseline vertical/horizontal offset for empty line state. @keywords empty height offset */
    emptyHeight?: number;
    /** Side inset for empty line state. @keywords empty inset */
    emptyInset?: number;
};
export type ChartSeriesLineProps = ChartSeriesLinePropsBasic & ChartSeriesLinePropsToken;
/** Default values for ChartSeriesLine properties. @keywords chart series line defaults */
export declare const defaultsChartSeriesLine: {
    areaStyle: string;
    lineSize: string;
    lineStyle: string;
    curve: string;
    stackedX: undefined;
    stackedY: undefined;
    showLine: boolean;
    emptyHeight: number;
    emptyInset: number;
};