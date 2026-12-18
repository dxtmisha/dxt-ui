// md5:c2557e1887e985829016ebf8dfa739d0 true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type SurfaceComponents = CellComponentInclude;
export type SurfaceEmits = {};
export interface SurfaceExpose extends ConstrExpose<HTMLDivElement, object> {}
export interface SurfaceSlots extends CellSlotsInclude {
    /** Main content slot of the surface panel @keywords slot, content */
    default?(props?: Record<string, unknown>): VNode[];
}
export type SurfaceClasses = {
    /** Root element classes */
    main: ConstrClass;
    body: string;
};