// md5:40139a06e11276ef516ae8ed22a71ea0 true
import type { ConstrClass } from '@dxtmisha/functional';

export type ListGroupComponents = MotionTransformComponentInclude;

export type ListGroupEmits = {};

export interface ListGroupExpose {
  /** Checks if the group is currently open. @keywords open state status */
  getOpen(): boolean;
}

export interface ListGroupSlots {
  /** Group header slot. @keywords head header */
  head?(props: ListGroupSlotsPropsInclude): any;
  /** Group list content slot. @keywords list content */
  list?(props: any): any;
}

export type ListGroupClasses = {
  main: ConstrClass;
  head: string;
  list: string;
};