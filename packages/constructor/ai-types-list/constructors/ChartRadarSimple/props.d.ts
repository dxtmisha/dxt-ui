// md5:427df730f0962f4c88fa279cba858bea true
type ChartRadarSimplePropsToken = {
    gridShape?: 'polygon' | 'circle';
    areaStyle?: 'tinted' | 'soft' | 'none';
    legendPosition?: 'bottom' | 'right';
    adaptive?: 'full' | 'compactAlways';
    container?: boolean;
};
/** Base props for the ChartRadarSimple radar chart component. @keywords chart radar simple props basic */
export type ChartRadarSimplePropsBasic = ClientOnlyPropsInclude & SkeletonPropsInclude & TextChartPropsInclude & TextNoDataPropsInclude & {
    /** Polar axes definitions (at least 3). @keywords axes polar radar */
    axes?: readonly ChartRadarSimpleAxis[];
    /** Radar polygon series list. @keywords data series radar polygon */
    data?: readonly ChartRadarSimpleSeries[];
    /** Global maximum scale value; auto-calculated when omitted. @keywords max scale radar */
    max?: number;
    /** Number of concentric web grid levels. @keywords levels grid radar */
    levels?: number;
    /** Palette sequence cycled for series without a palette. @keywords palettes palette radar */
    palettes?: readonly string[];
    /** Render circular vertex markers. @keywords showPoints points markers radar */
    showPoints?: boolean;
    /** Render interactive series legend. @keywords showLegend legend radar */
    showLegend?: boolean;
    /** Controlled active series index. @keywords activeIndex active series radar */
    activeIndex?: number;
    /** Enable hover, keyboard focus, and click selection. @keywords interactive hover focus selection radar */
    interactive?: boolean;
    /** Accessible figure label. @keywords ariaLabel accessibility radar */
    ariaLabel?: string;
};
/** Full ChartRadarSimple props combining base and token properties. @keywords chart radar simple props */
export type ChartRadarSimpleProps = ChartRadarSimplePropsBasic & ChartRadarSimplePropsToken;
/** Default prop values for ChartRadarSimple. @keywords chart radar simple defaults */
export declare const defaultsChartRadarSimple: {
    gridShape: string;
    areaStyle: string;
    legendPosition: string;
    adaptive: string;
    levels: number;
    showPoints: boolean;
    showLegend: boolean;
    interactive: boolean;
};