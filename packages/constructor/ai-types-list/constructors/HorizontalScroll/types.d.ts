// md5:62d75c880dbb028621d970a7769c1429 true
import type { VNode } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';

export type HorizontalScrollComponents = {};
export type HorizontalScrollEmits = {};

export interface HorizontalScrollExpose {
    /** Returns the main root HTML element. @keywords root element, container, dom */
    getElement(): HTMLDivElement | undefined;
    /** Scrolls the viewport to the currently selected item. @keywords scroll, navigate, active item */
    toSelected(): void;
}

export interface HorizontalScrollSlots {
    /** Default horizontal scroll content slot. @keywords content slot, default template */
    default?(props: HorizontalScrollControlItem): VNode[];
}

export type HorizontalScrollClasses = {
    main: ConstrClass;
};