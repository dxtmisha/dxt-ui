// md5:55432cbd8f380ef9c1102b9e4a31c4f8 true
import type { VNode } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';

export type ClientOnlyComponents = {};
export type ClientOnlyEmits = {};
export interface ClientOnlyExpose {}
export interface ClientOnlySlots {
  /** Default slot rendered on the client side. @keywords default, slot, client */
  default?(props?: Record<string, unknown>): VNode[];
}
export type ClientOnlyClasses = {
  /** Root element class. @keywords main, root, class */
  main: ConstrClass;
};