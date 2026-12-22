// md5:1e1c5d1d3dbc42046f95f947305f4be9 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type GridItemComponents = {};
export type GridItemEmits = {};
export interface GridItemExpose extends ConstrExpose<HTMLDivElement, object> {}
/** Available slots of the grid item component. @keywords grid item slot default content */
export interface GridItemSlots {
    /** Default grid item content slot. @keywords grid item slot default content */
    default?(props?: Record<string, unknown>): any;
}
/** CSS class map for the grid item component. @keywords grid item classes main */
export type GridItemClasses = {
    /** Main root element class. @keywords grid item class main root */
    main: ConstrClass;
};