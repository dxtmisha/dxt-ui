// md5:0a59464cb4c832ebdecc0033e1b39733 true
/** ChartTreemapSimple design token properties. @keywords treemap chart simple design tokens adaptive container */
type ChartTreemapSimplePropsToken = {
    adaptive?: 'full' | 'compactAlways';
    container?: boolean;
};
/** Base properties for the ChartTreemapSimple treemap chart. @keywords treemap chart simple basic props */
export type ChartTreemapSimplePropsBasic = ClientOnlyPropsInclude & SkeletonPropsInclude & TextChartPropsInclude & TextNoDataPropsInclude & {
    /** Treemap items; positive values determine tile areas. @keywords treemap data items tiles */
    data?: ChartTreemapSimpleList;
    /** Palette sequence cycled for tiles without an explicit `palette`. @keywords palette colors tiles */
    palettes?: readonly string[];
    /** Default unit suffix appended to tile values. @keywords unit suffix value */
    unit?: string;
    /** Show formatted numeric value inside tiles. @keywords value display numeric */
    showValue?: boolean;
    /** Show percentage share alongside tile values. @keywords percent share percentage */
    showPercent?: boolean;
    /** Controlled active tile index. @keywords active index selection */
    activeIndex?: number;
    /** Enable pointer/keyboard tile highlighting and selection. @keywords interactive hover select keyboard */
    interactive?: boolean;
    /** Accessible label for the chart. @keywords aria label accessibility */
    ariaLabel?: string;
};
export type ChartTreemapSimpleProps = ChartTreemapSimplePropsBasic & ChartTreemapSimplePropsToken;
/** Default values for ChartTreemapSimple properties. @keywords treemap chart simple defaults */
export declare const defaultsChartTreemapSimple: {
    adaptive: string;
    showValue: boolean;
    showPercent: boolean;
    interactive: boolean;
};