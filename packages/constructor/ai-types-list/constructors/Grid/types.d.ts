// md5:bbca82751a1fa674c9d6ad09e1c4aa13 true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type GridComponents = {};
export type GridEmits = {};
export interface GridExpose extends ConstrExpose<HTMLDivElement, object> {}
export interface GridSlots {
    /** Default grid content slot */
    default?(props?: Record<string, unknown>): VNode[];
}
export type GridClasses = {
    /** Main grid class */
    main: ConstrClass;
};