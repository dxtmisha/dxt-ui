// md5:b51dff11025c924318cc72db415bd1f9 true
import type { VNode } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';
export type SurfaceComponents = CellComponentInclude;
export type SurfaceEmits = {};
export interface SurfaceExpose {}
/** Surface component slots @keywords surface, slots */
export interface SurfaceSlots extends CellSlotsInclude {
    /** Main content slot of the surface panel */
    default?(props?: Record<string, unknown>): VNode[];
}
/** CSS classes for surface elements @keywords surface, classes */
export type SurfaceClasses = {
    /** Root element classes */
    main: ConstrClass;
    body: string;
};