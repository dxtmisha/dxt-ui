// md5:3e6d76e4d4bb163307e87486d5bad0e0 true
import type { VNode } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';

export type PaginationComponents = ButtonComponentInclude & MenuComponentInclude;

/** Pagination component events. @keywords pagination, emits, events */
export type PaginationEmits = EventClickEmits & ModelEmits<number> & {
  'update:rows': [value: number];
  'update:modelRows': [value: number];
  'more': [event: MouseEvent, options?: EventClickValue];
  'moreLite': [options?: EventClickValue];
  'morePrev': [event: MouseEvent, options?: EventClickValue];
  'morePrevLite': [options?: EventClickValue];
  'rows': [event: MouseEvent, options?: EventClickValue];
  'rowsLite': [options?: EventClickValue];
};

export interface PaginationExpose {}

/** Available pagination template slots. @keywords pagination, slots */
export interface PaginationSlots {
  leading?(props?: Record<string, unknown>): VNode[];
  info?(props?: Record<string, unknown>): VNode[];
  trailing?(props?: Record<string, unknown>): VNode[];
}

export type PaginationClasses = {
  main: ConstrClass;
  button: string;
  navigation: string;
  more: string;
  morePrev: string;
  info: string;
  menuRows: string;
  menuRowsLabel: string;
  ellipsis: string;
  spacer: string;
};