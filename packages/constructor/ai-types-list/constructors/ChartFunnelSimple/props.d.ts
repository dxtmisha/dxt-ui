// md5:ae9874b14deb113671f16ef37fc0163e true
type ChartFunnelSimplePropsToken = {
    align?: 'start' | 'center';
    adaptive?: 'full' | 'compactAlways';
    container?: boolean;
};
/** Basic ChartFunnelSimple properties. @keywords ChartFunnelSimple props basic */
export type ChartFunnelSimplePropsBasic = ClientOnlyPropsInclude & SkeletonPropsInclude & TextChartPropsInclude & TextNoDataPropsInclude & {
    /** Ordered funnel stages from entry to completion. @keywords data funnel stages */
    data?: ChartFunnelSimpleList;
    /** Palette sequence cycled for stages without palette. @keywords palettes colors */
    palettes?: readonly string[];
    /** Show step-to-step conversion rate vs previous stage. @keywords conversion rate */
    showConversion?: boolean;
    /** Show cumulative share percentage vs first stage. @keywords percent share */
    showPercent?: boolean;
    /** Accessible figure label. @keywords aria label accessibility */
    ariaLabel?: string;
};
/** Incoming component properties. @keywords ChartFunnelSimple props properties */
export type ChartFunnelSimpleProps = ChartFunnelSimplePropsBasic & ChartFunnelSimplePropsToken;
/** Default values for ChartFunnelSimple properties. @keywords ChartFunnelSimple defaults default */
export declare const defaultsChartFunnelSimple: {
    align: string;
    adaptive: string;
    showConversion: boolean;
    showPercent: boolean;
};