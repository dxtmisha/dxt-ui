// md5:c3566f523f857470270e0e412edf8098 true
import type { ConstrClass } from '@dxtmisha/functional';
export type ChartGaugeSimpleComponents = {};
/** Available events. @keywords events emits select */
export type ChartGaugeSimpleEmits = {
    /** Fired when a gauge ring or legend entry is selected. @keywords select event ring legend */
    select: [ring: ChartGaugeSimpleRing];
};
/** Available property contracts exposed via template ref. @keywords expose active index */
export interface ChartGaugeSimpleExpose {
    /** Updates the uncontrolled active ring index. @keywords activeIndex set update */
    setActiveIndex(index: number | undefined): void;
    /** Returns the currently active ring index. @keywords activeIndex get retrieve */
    getActiveIndex(): number | undefined;
}
/** Available slots. @keywords slots center legend empty */
export interface ChartGaugeSimpleSlots {
    /** Custom center KPI display slot. @keywords center slot kpi */
    center?(props: ChartGaugeSimpleCenterSlotProps): any;
    /** Custom legend slot. @keywords legend slot */
    legend?(props: ChartGaugeSimpleLegendSlotProps): any;
    /** Custom empty state slot. @keywords empty slot state */
    empty?(props: Record<string, never>): any;
}
/** Subclass class map. @keywords classes styling */
export type ChartGaugeSimpleClasses = {
    /** Root element classes. @keywords main root */
    main: ConstrClass;
    visual: string;
    svg: string;
    track: string;
    arc: string;
    target: string;
    center: string;
    centerValue: string;
    centerLabel: string;
    legend: string;
    legendItem: string;
    legendMarker: string;
    legendLabel: string;
    legendValue: string;
    empty: string;
    emptyRing: string;
    emptyLabel: string;
};