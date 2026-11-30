// md5:9a2a20284428fe725888b1acdf9745db true
import type { VNode } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';

export type ScrollStickyComponents = {};

export type ScrollStickyEmits = {};

export interface ScrollStickyExpose {}

export interface ScrollStickySlots {
  /** Default content slot with resize callback. @keywords default, slot, content */
  default?(props: {
    /** Recalculates scroll width. @keywords resize, recalculate, scroll */
    onResize(): void;
  }): VNode[];
  /** Context element replacement slot. @keywords context, slot, replacement */
  context?(props: ScrollStickyBindItem): VNode[];
  /** Scroll element replacement slot. @keywords scroll, slot, replacement */
  scroll?(props: ScrollStickyBindItem): VNode[];
}

export type ScrollStickyClasses = {
  main: ConstrClass;
  context: string;
  scroll: string;
};