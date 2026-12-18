// md5:42f6490f0deaa7748369aa4d515f328e true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type SkeletonItemComponents = {};
export type SkeletonItemEmits = {};
export interface SkeletonItemExpose extends ConstrExpose<HTMLDivElement, object> {}
export interface SkeletonItemSlots {
    /** Default slot for the skeleton item */
    default?(props?: Record<string, unknown>): VNode[];
}
export type SkeletonItemClasses = {
    /** Root element classes */
    main: ConstrClass;
};