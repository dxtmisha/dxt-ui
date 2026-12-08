// md5:c8bbea07d172b5bd5075d5884bdb276a true
import type { VNode } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';

export type HeadroomComponents = {};
export type HeadroomEmits = HeadroomEmitsInclude;
export type HeadroomExpose = HeadroomExposeInclude;

export interface HeadroomSlots {
  /** Default slot for headroom content. @keywords headroom, slot, default */
  default?(props?: Record<string, unknown>): VNode[];
}

export type HeadroomClasses = {
  /** Main headroom class style declaration. @keywords headroom, class, style */
  main: ConstrClass;
};