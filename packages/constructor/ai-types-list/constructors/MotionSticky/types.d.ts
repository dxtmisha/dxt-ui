// md5:7118e10afd9a6caf1943a10f464af5c9 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type MotionStickyComponents = {};
export type MotionStickyEmits = {
    /** Event triggered when sticky status changes */
    sticky: [status: boolean];
};
export interface MotionStickyExpose extends ConstrExpose<HTMLDivElement, object> {}
export interface MotionStickySlots {
    /** Slot for default content */
    default?(props: any): any;
}
export type MotionStickyClasses = {
    /** Main component class */
    main: ConstrClass;
};