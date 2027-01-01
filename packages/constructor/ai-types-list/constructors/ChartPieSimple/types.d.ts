// md5:fbaad73aaff56cce84d52b798b9d5ed0 true
/** Available events. @keywords chart-pie events emits select */
export type ChartPieSimpleEmits = {
    /** Fired when a slice or its legend entry is selected. @keywords select event slice legend */
    select: [
        slice: ChartPieSimpleSlice
    ];
};
/** Public API for managing the active slice index. @keywords chart-pie expose active index */
export interface ChartPieSimpleExpose {
    /** Sets the active highlighted slice index. @keywords set active index */
    setActiveIndex(index: number | undefined): void;
    /** Returns the active slice index. @keywords get active index */
    getActiveIndex(): number | undefined;
}
/** Available custom slots. @keywords chart-pie slots center legend empty */
export interface ChartPieSimpleSlots {
    /** Custom content rendered in a donut chart center. @keywords center slot donut */
    center?(props: ChartPieSimpleCenterSlotProps): any;
    /** Custom legend slot replacing the built-in legend. @keywords legend slot custom */
    legend?(props: ChartPieSimpleLegendSlotProps): any;
    /** Empty state slot rendered when data is empty. @keywords empty slot no-data */
    empty?(): any;
}
/** CSS class mapping for chart elements. @keywords chart-pie classes styles */
export type ChartPieSimpleClasses = {
    /** Root element class. @keywords root main */
    main: ConstrClass;
    visual: string;
    svg: string;
    slice: string;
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