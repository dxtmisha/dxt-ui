// md5:80e4f3568c4a802c9cf915fd937a7d35 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type PlateComponents = {};
export type PlateEmits = {};
export interface PlateExpose extends ConstrExpose<HTMLDivElement, object> {
}
export interface PlateSlots {
    /** Content placed on the plate. @keywords default slot content */
    default?(props?: Record<string, unknown>): any;
}
export type PlateClasses = {
    /** Root element classes. @keywords main root classes */
    main: ConstrClass;
};