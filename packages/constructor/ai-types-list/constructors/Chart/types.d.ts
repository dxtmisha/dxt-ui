// md5:ced64fcb6c116c77a9f25d35feabd7e0 true
/** Chart component connections. @keywords chart components */
export type ChartComponents = ChartAxisComponentInclude & ChartGridComponentInclude & ChartLegendComponentInclude & ChartReferenceLineComponentInclude & ChartSeriesBarComponentInclude & ChartSeriesBoxplotComponentInclude & ChartSeriesCandlestickComponentInclude & ChartSeriesHeatmapComponentInclude & ChartSeriesLineComponentInclude & ChartSeriesLollipopComponentInclude & ChartSeriesRangeComponentInclude & ChartSeriesScatterComponentInclude & ChartSeriesWaterfallComponentInclude & ChartTooltipComponentInclude;
/** Available chart events. @keywords chart events emits */
export type ChartEmits = {
    /** Fires when the active focus point changes. @keywords focus change */
    focusChange: [item: ChartFocusItem | undefined];
    /** Fires when a legend item is selected. @keywords legend select */
    legendSelect: [item: ChartLegendItem];
    /** Fires when a focused point or bar is clicked or activated via Enter/Space. @keywords select click activate */
    select: [item: ChartFocusItem];
};
/** Public chart API methods. @keywords chart expose api */
export interface ChartExpose {
    /** Forces immediate canvas size recalculation. @keywords update size canvas */
    updateSize(): void;
    /** Schedules label overlap collision recalculation. @keywords overlap labels */
    updateOverlap(): void;
    /** Returns the currently focused point metadata. @keywords focus get */
    getFocus(): ChartFocusItem | undefined;
    /** Clears the active point focus. @keywords clear focus */
    clearFocus(): void;
}
/** Available chart slots. @keywords chart slots */
export interface ChartSlots {
    /** Custom series and overlays inside the chart canvas. @keywords default slot series */
    default?(props: Record<string, never>): any;
    /** Custom grid layer slot. @keywords grid slot */
    grid?(props: Record<string, never>): any;
    /** Custom X-axis slot. @keywords axis x slot */
    axisX?(props: Record<string, never>): any;
    /** Custom Y-axis slot. @keywords axis y slot */
    axisY?(props: Record<string, never>): any;
    /** Custom tooltip slot. @keywords tooltip slot */
    tooltip?(props: Record<string, never>): any;
    /** Custom legend slot. @keywords legend slot */
    legend?(props: Record<string, never>): any;
    /** Custom empty state slot rendered when all series have no data. @keywords empty slot */
    empty?(props: Record<string, never>): any;
}
/** Chart CSS class names. @keywords chart classes */
export type ChartClasses = {
    main: ConstrClass;
    body: string;
    top: string;
    axisX: string;
    axisY: string;
    canvas: string;
    empty: string;
    emptyLine: string;
    emptyLabel: string;
    legend: string;
};