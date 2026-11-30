// md5:cc6961f311b90bca75d422a0c9a59cd0 true
import type { VNode } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';

export type HeaderComponents = IconComponentInclude;

export type HeaderEmits = {};

export interface HeaderExpose {}

/** Header component slots @keywords header, slots */
export interface HeaderSlots extends LabelSlots, CaptionSlots {
  /** Trailing content slot */
  trailing?(props?: Record<string, unknown>): VNode[];
}

/** Header element class names @keywords header, classes, styling */
export type HeaderClasses = {
  /** Root element class */
  main: ConstrClass;
  label: string;
  caption: string;
  icon: string;
  space: string;
};