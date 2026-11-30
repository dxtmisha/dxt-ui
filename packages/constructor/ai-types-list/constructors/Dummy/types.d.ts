// md5:0d671a7771ae65dbc5f212e2bf92263f true
import type { VNode } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';

export type DummyComponents = {};
export type DummyEmits = {};
export interface DummyExpose {}
export interface DummySlots {
    /** Default component slot. @keywords slot, default */
    default?(props?: Record<string, unknown>): VNode[];
}
export type DummyClasses = {
    /** Root element classes. @keywords root, class */
    main: ConstrClass;
};