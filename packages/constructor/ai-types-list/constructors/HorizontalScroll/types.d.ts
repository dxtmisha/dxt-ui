// md5:95482d2b9df45540ce6b7b7a86b0c3f4 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Components required for HorizontalScroll to work. @keywords components dependencies */
export type HorizontalScrollComponents = {};
/** Available HorizontalScroll events. @keywords events emits */
export type HorizontalScrollEmits = {};
/** HorizontalScroll public expose API. @keywords expose api element scroll */
export interface HorizontalScrollExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Returns the main HTML element. @keywords element get */
    getElement(): HTMLDivElement | undefined;
    /** Scrolls the area to the currently selected element. @keywords scroll selected */
    toSelected(): void;
}
/** HorizontalScroll slots. @keywords slots default */
export interface HorizontalScrollSlots {
    /** Default horizontal scroll content slot. @keywords slot default content */
    default?(props: HorizontalScrollControlItem): any;
}
/** HorizontalScroll CSS class map. @keywords classes css */
export type HorizontalScrollClasses = {
    main: ConstrClass;
};