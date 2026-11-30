// md5:6dc155d34b6242e0d6413d4300e7b072 true
import type { VNode } from 'vue';
import type { ConstrClass, ListSelectedList } from '@dxtmisha/functional';

export type ChipGroupComponents = ChipComponentInclude;
export type ChipGroupEmits = EventClickEmits & ModelEmitsSelected<ListSelectedList>;
export interface ChipGroupExpose {}

export interface ChipGroupSlots {
  /** Slot for displaying a custom list of chips. @keywords slot, default, chips */
  default?(props?: Record<string, unknown>): VNode[];
}

export type ChipGroupClasses = {
  main: ConstrClass;
  item: string;
};