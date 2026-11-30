// md5:c820fab3f83896f9cfbca6126e5958ad true
import type { VNode } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';

export type SkeletonItemComponents = {};
export type SkeletonItemEmits = {};
export interface SkeletonItemExpose {}
export interface SkeletonItemSlots {
    /** Default slot for the skeleton item. @keywords skeleton slot */
    default?(props?: Record<string, unknown>): VNode[];
}
export type SkeletonItemClasses = {
    /** Root element classes. */
    main: ConstrClass;
};