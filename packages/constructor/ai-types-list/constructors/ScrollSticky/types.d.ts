// md5:b897e344e1017cebdc966bbd336c08b1 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type ScrollStickyComponents = {};
export type ScrollStickyEmits = {};
export interface ScrollStickyExpose extends ConstrExpose<HTMLDivElement, object> {
}
/** Slots for overriding ScrollSticky content, context, and scroll elements. @keywords ScrollSticky slots default context scroll */
export interface ScrollStickySlots {
    /** Default content slot exposing resize recalculation. @keywords ScrollSticky default slot content resize */
    default?(props: {
        /** Recalculates the scroll width. @keywords ScrollSticky resize recalculate scrollWidth */
        onResize(): void;
    }): any;
    /** Slot replacing the context element. @keywords ScrollSticky context slot bind item */
    context?(props: ScrollStickyBindItem): any;
    /** Slot replacing the scroll element. @keywords ScrollSticky scroll slot bind item */
    scroll?(props: ScrollStickyBindItem): any;
}
/** Class names of ScrollSticky component parts. @keywords ScrollSticky classes main context scroll */
export type ScrollStickyClasses = {
    /** Main class name. @keywords ScrollSticky main class */
    main: ConstrClass;
    context: string;
    scroll: string;
};