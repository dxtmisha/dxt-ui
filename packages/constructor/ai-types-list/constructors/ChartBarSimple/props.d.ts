// md5:bf0166bcb069c24bcc4fcef8193d7af6 true
type ChartBarSimplePropsToken = {
    orientation?: 'vertical' | 'horizontal';
    adaptive?: 'full' | 'compactAlways';
    container?: boolean;
};
/** Basic properties for the ChartBarSimple component. @keywords chart bar simple props basic */
export type ChartBarSimplePropsBasic = ClientOnlyPropsInclude & SkeletonPropsInclude & TextChartPropsInclude & TextNoDataPropsInclude & {
    /** Bar items to display. @keywords data items bars */
    data: ChartBarSimpleList;
    /** Show value labels as percentages of the total. @keywords showPercent percent labels */
    showPercent?: boolean;
    /** Minimum bar width in pixels before overflow collapse. @keywords minBarWidth min width bar */
    minBarWidth?: number;
    /** Maximum visible bars before overflow collapse. @keywords maxItems max items bars */
    maxItems?: number;
    /** Horizontal gap in pixels between bars. @keywords barGap gap spacing */
    barGap?: number;
    /** Explicit container width override. @keywords width container override */
    width?: number;
    /** Accessible label describing the chart. @keywords ariaLabel accessible label aria */
    ariaLabel?: string;
};
/** Incoming properties for ChartBarSimple. @keywords chart bar simple props */
export type ChartBarSimpleProps = ChartBarSimplePropsBasic & ChartBarSimplePropsToken;
/** Default property values. @keywords defaults chart bar simple defaults */
export declare const defaultsChartBarSimple: {
    orientation: string;
    minBarWidth: number;
    maxItems: number;
    barGap: number;
};
export {};