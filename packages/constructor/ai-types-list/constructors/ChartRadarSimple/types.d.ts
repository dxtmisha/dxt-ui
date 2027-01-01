// md5:7320631660eac121b678540239c96a0c true
/**
 * Available events for the radar chart component.
 * @keywords radar chart events emits select
 */
export type ChartRadarSimpleEmits = {
    /** Fired on radar series polygon or legend item selection @keywords select series event */
    select: [series: ChartRadarSimpleSeriesGeometry];
};
/**
 * Public API methods for controlling the active series index.
 * @keywords radar chart expose API active index
 */
export interface ChartRadarSimpleExpose {
    /** Updates the uncontrolled active series index @keywords set active series index */
    setActiveIndex(index: number | undefined): void;
    /** Returns the currently active series index @keywords get active series index */
    getActiveIndex(): number | undefined;
}
/**
 * Available slots for the radar chart component.
 * @keywords radar chart slots legend empty
 */
export interface ChartRadarSimpleSlots {
    /** Custom legend slot @keywords legend slot */
    legend?(props: ChartRadarSimpleLegendSlotProps): any;
    /** Custom empty state slot @keywords empty slot */
    empty?(props: Record<string, never>): any;
}
/**
 * Class names for the radar chart component sub-elements.
 * @keywords radar chart classes
 */
export type ChartRadarSimpleClasses = {
    main: ConstrClass;
    visual: string;
    svg: string;
    grid: string;
    spoke: string;
    axisLabel: string;
    series: string;
    area: string;
    stroke: string;
    point: string;
    legend: string;
    legendItem: string;
    legendMarker: string;
    legendLabel: string;
    empty: string;
    emptyWeb: string;
    emptyLabel: string;
};


Wait — the import statement. The instruction says "Do NOT include file paths, links, or internal imports in the output." Since `@dxtmiha/functional` is an external package import and ConstrClass is referenced in ChartRadarSimpleClasses, I should keep the import to keep the output valid TypeScript. Let me reconsider — the reference type ConstrClass is needed. But the instruction says remove internal imports. This is external. Keep it.

Actually, let me re-read the full instruction: "Remove internal `import` statements and internal re-exports. Keep external package exports." The import from '@dxtmiha/functional' is external. So keep it.

Let me include the import statement at the top.

Actually the rule about "Do NOT include file paths, links, or internal imports" - the import from '@dxtmiha/functional' is not internal. So keep the import.

Let me add it back.
import type { ConstrClass } from '@dxtmiha/functional';

/**
 * Available events for the radar chart component.
 * @keywords radar chart events emits select
 */
export type ChartRadarSimpleEmits = {
    /** Fired on radar series polygon or legend item selection @keywords select series event */
    select: [series: ChartRadarSimpleSeriesGeometry];
};
/**
 * Public API methods for controlling the active series index.
 * @keywords radar chart expose API active index
 */
export interface ChartRadarSimpleExpose {
    /** Updates the uncontrolled active series index @keywords set active series index */
    setActiveIndex(index: number | undefined): void;
    /** Returns the currently active series index @keywords get active series index */
    getActiveIndex(): number | undefined;
}
/**
 * Available slots for the radar chart component.
 * @keywords radar chart slots legend empty
 */
export interface ChartRadarSimpleSlots {
    /** Custom legend slot @keywords legend slot */
    legend?(props: ChartRadarSimpleLegendSlotProps): any;
    /** Custom empty state slot @keywords empty slot */
    empty?(props: Record<string, never>): any;
}
/**
 * Class names for the radar chart component sub-elements.
 * @keywords radar chart classes
 */
export type ChartRadarSimpleClasses = {
    main: ConstrClass;
    visual: string;
    svg: string;
    grid: string;
    spoke: string;
    axisLabel: string;
    series: string;
    area: string;
    stroke: string;
    point: string;
    legend: string;
    legendItem: string;
    legendMarker: string;
    legendLabel: string;
    empty: string;
    emptyWeb: string;
    emptyLabel: string;
};