// md5:996b43d1680ff23fc9dbc98b8160dc88 true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type ClientOnlyComponents = {};
export type ClientOnlyEmits = {};
export interface ClientOnlyExpose extends ConstrExpose<HTMLDivElement, object> {}
export interface ClientOnlySlots {
    /** Default slot rendered on the client side @keywords slot client-only */
    default?(props?: Record<string, unknown>): VNode[];
}
export type ClientOnlyClasses = {
    main: ConstrClass;
};