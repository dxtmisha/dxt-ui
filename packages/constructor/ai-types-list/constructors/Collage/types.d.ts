// md5:f686d258437e7bd4e44a0b96b37a2146 true
import type { VNode } from 'vue';
import type { ConstrClass, ListSelectedList } from '@dxtmisha/functional';

export type CollageComponents = CollageItemComponentInclude;
export type CollageEmits = EventClickEmits & ModelEmitsSelected<ListSelectedList>;

export interface CollageExpose extends EventClickExpose {
  /** Recalculates and updates the layout. @keywords update, recalculate, layout, refresh */
  update(): void;
}

export interface CollageSlots {
  /** Default slot for custom content. @keywords default, slot, render */
  default?(props?: Record<string, unknown>): VNode[];
}

export type CollageClasses = {
  main: ConstrClass;
  body: string;
  item: string;
};