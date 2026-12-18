// md5:134c1b33da6373f58a38934d77386dc8 true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type HorizontalScrollComponents = {};
export type HorizontalScrollEmits = {};
/** Exposed API for HorizontalScroll. @keywords expose, scroll */
export interface HorizontalScrollExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Returns the main HTML element. @keywords element, dom, root */
    getElement(): HTMLDivElement | undefined;
    /** Scrolls the area to the currently selected element. @keywords scroll, selected */
    toSelected(): void;
}
export interface HorizontalScrollSlots {
    /** Slot for default horizontal scroll content. @keywords slot, default, content */
    default?(props: HorizontalScrollControlItem): VNode[];
}
export type HorizontalScrollClasses = {
    main: ConstrClass;
};