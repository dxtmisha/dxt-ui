// md5:f13ace7cb165ec78db0c716dc4b3ab7e true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type HeadroomComponents = {};
export type HeadroomEmits = HeadroomEmitsInclude;
export type HeadroomExpose = ConstrExpose<HTMLDivElement, HeadroomExposeInclude>;
export interface HeadroomSlots {
    /** Default slot for headroom content */
    default?(props?: Record<string, unknown>): VNode[];
}
export type HeadroomClasses = {
    /** Main headroom class */
    main: ConstrClass;
};