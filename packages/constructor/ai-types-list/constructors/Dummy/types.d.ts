// md5:f3531665030db43eea789935cc175913 true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type DummyComponents = {};
export type DummyEmits = {};
export interface DummyExpose extends ConstrExpose<HTMLDivElement, object> {}
export interface DummySlots {
    /** Default component slot */
    default?(props?: Record<string, unknown>): VNode[];
}
export type DummyClasses = {
    /** Root element classes */
    main: ConstrClass;
};