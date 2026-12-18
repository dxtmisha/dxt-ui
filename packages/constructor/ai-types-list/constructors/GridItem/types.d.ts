// md5:c0202408378a351c19f0b894ac4bbf3f true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type GridItemComponents = {};
export type GridItemEmits = {};
export interface GridItemExpose extends ConstrExpose<HTMLDivElement, object> {}
export interface GridItemSlots {
    /** Default grid item content slot */
    default?(props?: Record<string, unknown>): VNode[];
}
export type GridItemClasses = {
    /** Main component class */
    main: ConstrClass;
};