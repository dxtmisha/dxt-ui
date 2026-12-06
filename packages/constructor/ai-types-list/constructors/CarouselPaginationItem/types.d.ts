// md5:05a4f9d816eb95e59bec2a2cf1ef4f1d true
import type { VNode } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';

export type CarouselPaginationItemComponents = {};

export type CarouselPaginationItemEmits = CarouselPaginationItemEmitsInclude;

export interface CarouselPaginationItemExpose extends EventClickExpose {
  /** Checks whether the item is currently selected. @keywords selected, active, isSelected */
  isSelected(): boolean;
}

export interface CarouselPaginationItemSlots {
  /** Default slot for custom pagination item content. @keywords slot, default, template */
  default?(props: CarouselPaginationItemSlotDefault): VNode[];
}

export type CarouselPaginationItemClasses = {
  main: ConstrClass;
};