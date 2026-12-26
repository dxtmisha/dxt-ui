// md5:36e0d3f5a689aa0c01d63ecd0ff3f7fc true
import type { ConstrClass } from '@dxtmisha/functional';
export type ChartLegendComponents = {};
export type ChartLegendEmits = {
    /** Fired when a legend item is selected. */
    select: [item: ChartLegendItem];
};
export interface ChartLegendExpose {}
export interface ChartLegendSlots {
    /** Custom slot for rendering each legend item. */
    item?(props: ChartLegendItemSlotProps): any;
}
export type ChartLegendClasses = {
    /** Root element classes. */
    main: ConstrClass;
    item: string;
    color: string;
    label: string;
};