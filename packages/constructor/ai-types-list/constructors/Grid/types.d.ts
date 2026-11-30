// md5:ec559ddb8d915c1654288fdaf6314dfd true
import type { VNode } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';

export type GridComponents = {};
export type GridEmits = {};
export interface GridExpose {}
export interface GridSlots {
  /** Default grid content slot @keywords slot, default */
  default?(props?: Record<string, unknown>): VNode[];
}
export type GridClasses = {
  /** Main grid container class @keywords main, class */
  main: ConstrClass;
};