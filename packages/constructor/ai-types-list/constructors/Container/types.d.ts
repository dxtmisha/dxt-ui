// md5:adc42bc53120e05b9353d5cee83b3e41 true
import type { VNode } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';

export type ContainerComponents = {};
export type ContainerEmits = {};
export interface ContainerExpose {}
export interface ContainerSlots {
  /** Default slot content. @keywords default, slot */
  default?(props?: Record<string, unknown>): VNode[];
}
export type ContainerClasses = {
  main: ConstrClass;
};