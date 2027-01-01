// md5:c9a276f8b30ea51f241db958615cfdc6 true
import type { ConstrClass } from '@dxtmisha/functional';
export type ChartStackedSimpleComponents = {};
/** Available events. @keywords events emits */
export type ChartStackedSimpleEmits = {
    /** Fired when a segment or legend entry is selected. @keywords select segment legend event */
    select: [segment: ChartStackedSimpleSegment];
};
/** Public methods exposed by the component. @keywords expose methods active segment */
export interface ChartStackedSimpleExpose {
    /** Sets the active highlighted segment index. @keywords set active segment index */
    setActiveIndex(index: number | undefined): void;
    /** Returns the currently active segment index. @keywords get active segment index */
    getActiveIndex(): number | undefined;
}
/** Available slots. @keywords slots legend empty */
export interface ChartStackedSimpleSlots {
    /** Custom legend slot replacing the built-in legend. @keywords slot legend custom */
    legend?(props: ChartStackedSimpleLegendSlotProps): any;
    /** Custom empty state slot rendered when data is empty. @keywords slot empty state */
    empty?(): any;
}
/** CSS class names for component parts. @keywords classes styling */
export type ChartStackedSimpleClasses = {
    main: ConstrClass;
    track: string;
    segment: string;
    legend: string;
    legendItem: string;
    legendMarker: string;
    legendLabel: string;
    legendValue: string;
    empty: string;
    emptyTrack: string;
    emptyLabel: string;
};