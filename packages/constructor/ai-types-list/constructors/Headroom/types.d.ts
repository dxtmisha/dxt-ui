// md5:d21757d9ed0ab622be8e5dd9eaeaef83 true
import type { VNode } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';

export type HeadroomComponents = {};
export type HeadroomEmits = HeadroomEmitsInclude;
export type HeadroomExpose = HeadroomExposeInclude;
export interface HeadroomSlots {
  /** Default slot for headroom content @keywords slot, default */
  default?(props?: Record<string, unknown>): VNode[];
}
export type HeadroomClasses = {
  main: ConstrClass;
};