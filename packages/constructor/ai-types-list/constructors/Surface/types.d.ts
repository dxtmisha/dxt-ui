// md5:664188cd400dbe9a94276def3ff90b3a true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type SurfaceComponents = CellComponentInclude;
export type SurfaceEmits = {};
export interface SurfaceExpose extends ConstrExpose<HTMLDivElement, object> {}
export interface SurfaceSlots extends CellSlotsInclude {
    default?(props?: Record<string, unknown>): any;
}
export type SurfaceClasses = {
    main: ConstrClass;
    body: string;
};