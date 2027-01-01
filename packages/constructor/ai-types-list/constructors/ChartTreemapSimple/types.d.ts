// md5:2179b10e772ea1bf1a01a34b3935855f true
import type { ConstrClass } from '@dxtmisha/functional';

export type ChartTreemapSimpleComponents = {};

/** Available events for ChartTreemapSimple. @keywords events emits select */
export type ChartTreemapSimpleEmits = {
    /** Fired when a treemap tile is clicked or activated via keyboard. @keywords select tile click keyboard */
    select: [tile: ChartTreemapSimpleTile];
};

/** Exposed API for ChartTreemapSimple. @keywords expose active tile index api */
export interface ChartTreemapSimpleExpose {
    /** Sets uncontrolled active tile index. @keywords set active index tile */
    setActiveIndex(index: number | undefined): void;
    /** Returns current active tile index. @keywords get active index tile */
    getActiveIndex(): number | undefined;
}

/** Available slots for ChartTreemapSimple. @keywords slots tile empty */
export interface ChartTreemapSimpleSlots {
    /** Custom tile content slot. @keywords tile content slot */
    tile?(props: ChartTreemapSimpleTileSlotProps): any;
    /** Custom empty state slot. @keywords empty state slot */
    empty?(props: Record<string, never>): any;
}

/** Available CSS classes for ChartTreemapSimple. @keywords classes styles */
export type ChartTreemapSimpleClasses = {
    main: ConstrClass;
    canvas: string;
    tile: string;
    tileLabel: string;
    tileValue: string;
    empty: string;
    emptyGrid: string;
    emptyLabel: string;
};