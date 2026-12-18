// md5:9505f5d5f2a59ad4309f807711f0f247 true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type BlockComponents = HeaderComponentInclude;
export type BlockEmits = {};
export interface BlockExpose extends ConstrExpose<HTMLDivElement, object> {}
/** Component slots @keywords BlockSlots, slots */
export interface BlockSlots extends HeaderSlotsInclude, DescriptionSlots {
    /** Headline slot */
    headline?(props?: Record<string, unknown>): VNode[];
    /** Default slot */
    default?(props?: Record<string, unknown>): VNode[];
}
/** Component CSS classes @keywords BlockClasses, classes */
export type BlockClasses = {
    /** Root element class */
    main: ConstrClass;
    headline: string;
    header: string;
    description: string;
    body: string;
};