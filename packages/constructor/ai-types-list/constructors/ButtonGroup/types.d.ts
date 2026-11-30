// md5:decd703c0ae808fad36392e5473bebb5 true
import type { VNode } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';

export type ButtonGroupComponents = ButtonComponentInclude;
export type ButtonGroupEmits = EventClickEmits;
export interface ButtonGroupExpose {}
export interface ButtonGroupSlots {
  /** Default slot for custom button elements. @keywords slot, default, button */
  default?(props?: Record<string, unknown>): VNode[];
}
export type ButtonGroupClasses = {
  main: ConstrClass;
  item: string;
};