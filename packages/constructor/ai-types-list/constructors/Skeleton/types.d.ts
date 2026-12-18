// md5:54fb1fbbe5a2113e57878c13d0910911 true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type SkeletonComponents = {};
export type SkeletonEmits = {};
/** Exposed properties and methods for the skeleton component @keywords skeleton, expose */
export interface SkeletonExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Checks whether the skeleton is currently active @keywords skeleton, active, status */
    isActive(): boolean;
}
/** Available slots for the skeleton component @keywords skeleton, slots */
export interface SkeletonSlots {
    /** Slot for default skeleton content @keywords skeleton, slot, default */
    default?(props: SkeletonClassesList): VNode[];
}
export type SkeletonClasses = {
    main: ConstrClass;
};