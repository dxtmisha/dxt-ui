// md5:00ffb6de918fba91466e927286ae0193 true
import type { VNode } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';

export type BulletComponents = BulletItemComponentInclude;

export type BulletEmits = {};

export interface BulletExpose {}

export interface BulletSlots {
  /** Default slot for custom bullet items. @keywords bullet slot default */
  default?(props?: Record<string, unknown>): VNode[];
}

export type BulletClasses = {
  main: ConstrClass;
  item: string;
};