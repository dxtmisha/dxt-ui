// md5:bdd8c787ba8a4ba8818f338cc44db168 true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type ScrollStickyComponents = {};
export type ScrollStickyEmits = {};
export interface ScrollStickyExpose extends ConstrExpose<HTMLDivElement, object> {}
/** Available slots for ScrollSticky @keywords scrollSticky, slots */
export interface ScrollStickySlots {
    /** Default ScrollSticky content slot @keywords slot, default */
    default?(props: {
        /** Recalculates scroll width @keywords resize, scrollWidth */
        onResize(): void;
    }): VNode[];
    /** Slot for context element replacement @keywords slot, context */
    context?(props: ScrollStickyBindItem): VNode[];
    /** Slot for scroll element replacement @keywords slot, scroll */
    scroll?(props: ScrollStickyBindItem): VNode[];
}
export type ScrollStickyClasses = {
    main: ConstrClass;
    context: string;
    scroll: string;
};