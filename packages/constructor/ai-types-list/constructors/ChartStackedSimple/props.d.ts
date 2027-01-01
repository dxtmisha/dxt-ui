// md5:3c495e274c6216592c2082cc8b157e8d true
type ChartStackedSimplePropsToken = {
    size?: 'sm' | 'md' | 'lg';
    adaptive?: 'full' | 'compactAlways';
    container?: boolean;
};
/** Basic properties of the ChartStackedSimple component. @keywords chart stacked simple props basic 100% bar segments legend */
export type ChartStackedSimplePropsBasic = ClientOnlyPropsInclude & SkeletonPropsInclude & TextChartPropsInclude & TextNoDataPropsInclude & {
    /** Segment items rendered across a 100% stacked bar. @keywords data segments items stacked bar */
    data?: ChartStackedSimpleList;
    /** Palette sequence cycled for segments without an explicit palette. @keywords palettes colors sequence cycle */
    palettes?: readonly string[];
    /** Show synchronized legend below the bar. @keywords legend show toggle */
    showLegend?: boolean;
    /** Show share percentage in legend. @keywords percent percentage legend share */
    showPercent?: boolean;
    /** Show formatted value alongside percentage in legend. @keywords values formatted value legend */
    showValues?: boolean;
    /** Enable hover, keyboard focus, and click selection. @keywords interactive hover focus selection click */
    interactive?: boolean;
    /** Controlled active segment index. @keywords activeIndex active segment selected controlled */
    activeIndex?: number;
    /** Accessible figure label. @keywords ariaLabel accessibility label aria */
    ariaLabel?: string;
};
/** Incoming properties for ChartStackedSimple, combining basic props and design tokens. @keywords chart stacked simple props incoming */
export type ChartStackedSimpleProps = ChartStackedSimplePropsBasic & ChartStackedSimplePropsToken;
/** Default values for ChartStackedSimple properties. @keywords defaults default values config chart stacked simple */
export declare const defaultsChartStackedSimple: {
    size: string;
    adaptive: string;
    showLegend: boolean;
    showPercent: boolean;
    showValues: boolean;
    interactive: boolean;
};