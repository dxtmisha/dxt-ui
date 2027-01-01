// md5:227fb6896ba657e74a5fa3e4c5575364 true
type ChartPieSimplePropsToken = {
    donut?: boolean;
    legendPosition?: 'bottom' | 'right';
    adaptive?: 'full' | 'compactAlways';
    container?: boolean;
};
/** Props of the ChartPieSimple component. @keywords chart pie simple props basic data palettes */
export type ChartPieSimplePropsBasic = ClientOnlyPropsInclude & SkeletonPropsInclude & TextChartPropsInclude & TextNoDataPropsInclude & {
    /** Slice items to render. @keywords data slices items */
    data?: ChartPieSimpleList;
    /** Palette sequence cycled for slices without `palette`. @keywords palettes colors sequence */
    palettes?: readonly string[];
    /** Donut inner radius ratio in [0..0.85], applied when `donut` is true. @keywords donut innerRadius ratio */
    innerRadius?: number;
    /** Angular gap in degrees between adjacent slices. @keywords padAngle gap degrees */
    padAngle?: number;
    /** Starting angle in degrees; -90 points to 12 o'clock. @keywords startAngle rotation degrees */
    startAngle?: number;
    /** Display the built-in interactive legend. @keywords legend interactive */
    showLegend?: boolean;
    /** Show share percentage next to values in legend and center. @keywords percent percentage share */
    showPercent?: boolean;
    /** Secondary label shown in donut center beneath the total. @keywords centerLabel label donut */
    centerLabel?: string;
    /** Explicit primary value override in donut center. @keywords centerValue total donut */
    centerValue?: string | number;
    /** Controlled index of the active slice. @keywords activeIndex active slice selection */
    activeIndex?: number;
    /** Enable pointer and keyboard slice highlighting and selection. @keywords interactive keyboard pointer */
    interactive?: boolean;
    /** Accessible label for the chart figure. @keywords ariaLabel accessibility label */
    ariaLabel?: string;
};
/** Incoming props of ChartPieSimple. @keywords chart pie simple props */
export type ChartPieSimpleProps = ChartPieSimplePropsBasic & ChartPieSimplePropsToken;
/** Default values for ChartPieSimple props. @keywords chart pie simple defaults */
export declare const defaultsChartPieSimple: {
    legendPosition: string;
    adaptive: string;
    innerRadius: number;
    padAngle: number;
    startAngle: number;
    showLegend: boolean;
    showPercent: boolean;
    interactive: boolean;
};