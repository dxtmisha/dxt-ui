// md5:40500f937364cbe8c8c66658513d7bcd true
import type { ConstrClass } from '@dxtmisha/functional';
/** Connected component mixins available on the chart. @keywords chart components include mixins */
export type ChartComponents = ChartAxisComponentInclude & ChartGridComponentInclude & ChartLegendComponentInclude & ChartReferenceLineComponentInclude & ChartSeriesBarComponentInclude & ChartSeriesLineComponentInclude & ChartTooltipComponentInclude;
/** Chart event signatures. @keywords chart events focus legendSelect */
export type ChartEmits = {
    /** Fired when active focus point changes. @keywords chart focus change event */
    focus: [item: ChartFocusItem | undefined];
    /** Fired when a legend item is selected. @keywords chart legend select event */
    legendSelect: [item: ChartLegendItem];
};
/** Public imperative chart API exposed to callers. @keywords chart expose api methods */
export interface ChartExpose {
    /** Forces immediate canvas size recalculation. @keywords chart update size resize */
    updateSize(): void;
    /** Schedules label overlap collision recalculation. @keywords chart overlap collision recalc */
    resetOverlap(): void;
    /** Returns currently focused point metadata. @keywords chart focus get */
    getFocus(): ChartFocusItem | undefined;
    /** Clears active point focus. @keywords chart focus clear */
    clearFocus(): void;
}
/** Chart content slot signatures. @keywords chart slots */
export interface ChartSlots {
    /** Custom series and overlays placed inside the chart canvas. @keywords chart slot series overlay */
    default?(props: Record<string, never>): any;
    /** Custom grid layer slot. @keywords chart slot grid */
    grid?(props: Record<string, never>): any;
    /** Custom X-axis slot. @keywords chart slot axisX */
    axisX?(props: Record<string, never>): any;
    /** Custom Y-axis slot. @keywords chart slot axisY */
    axisY?(props: Record<string, never>): any;
    /** Custom tooltip slot. @keywords chart slot tooltip */
    tooltip?(props: Record<string, never>): any;
    /** Custom legend slot. @keywords chart slot legend */
    legend?(props: Record<string, never>): any;
}
/** Chart element class name map. @keywords chart classes styles */
export type ChartClasses = {
    /** Root element classes. @keywords chart classes root main */
    main: ConstrClass;
    body: string;
    top: string;
    axisX: string;
    axisY: string;
    canvas: string;
    legend: string;
};