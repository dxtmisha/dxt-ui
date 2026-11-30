// md5:46ca0631c216724ee8f829087eb08d2d true
import type { VNode } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';

export type HorizontalScrollComponents = {};

export type HorizontalScrollEmits = {};

export interface HorizontalScrollExpose {
    /** Retrieves the root container HTML element. @keywords root, element, dom */
    getElement(): HTMLDivElement | undefined;
    /** Scrolls the viewport to the currently selected item. @keywords scroll, navigate, to selected */
    toSelected(): void;
}

export interface HorizontalScrollSlots {
    /** Default slot for horizontal scrollable items. @keywords slot, content, render */
    default?(props: HorizontalScrollControlItem): VNode[];
}

export type HorizontalScrollClasses = {
    main: ConstrClass;
};