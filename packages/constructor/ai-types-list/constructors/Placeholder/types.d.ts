// md5:35a8f886cc5374ce31dd623e7bbdae40 true
import type { VNode } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';

export type PlaceholderComponents = ImageComponentInclude & ActionsComponentInclude;
export type PlaceholderEmits = ImageEmitsInclude & ActionsEmitsInclude;
export interface PlaceholderExpose {}
export interface PlaceholderSlots extends LabelSlots, DescriptionSlots {
  /** Context slot inserted between description and actions @keywords slot, context */
  context?(props?: Record<string, unknown>): VNode[];
}
export type PlaceholderClasses = {
  main: ConstrClass;
  image: string;
  label: string;
  description: string;
  actions: string;
};