// md5:2e53eec55a7b546db5d406df07a94cdc true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type BleedComponents = {};
export type BleedEmits = {};
export interface BleedExpose extends ConstrExpose<HTMLDivElement, object> {}
/** Available slots. @keywords bleed slots */
export interface BleedSlots {
    /** Slot for default bleed content. @keywords bleed slot default content */
    default?(props?: Record<string, unknown>): any;
}
export type BleedClasses = {
    main: ConstrClass;
};