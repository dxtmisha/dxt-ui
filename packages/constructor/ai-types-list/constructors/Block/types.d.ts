// md5:bc2de622671893bf3214fcf26d261b6b true
import type { VNode } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';

export type BlockComponents = HeaderComponentInclude;
export type BlockEmits = {};
export interface BlockExpose {}

export interface BlockSlots extends HeaderSlotsInclude, DescriptionSlots {
  /** Slot for rendering headline element @keywords headline, slot */
  headline?(props?: Record<string, unknown>): VNode[];
  /** Default slot for content @keywords default, slot */
  default?(props?: Record<string, unknown>): VNode[];
}

export type BlockClasses = {
  /** Root element class */
  main: ConstrClass;
  headline: string;
  header: string;
  description: string;
  body: string;
};