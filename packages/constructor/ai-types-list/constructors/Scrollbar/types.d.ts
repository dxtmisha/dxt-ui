// md5:a77a4e446011b75eb19d67ed14c5a4b0 true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type ScrollbarComponents = {};
/** Scrollbar component events @keywords scrollbar, emits, events, scroll, edge */
export type ScrollbarEmits = {
    /** Triggered when reaching the top */
    top: [isTop: boolean];
    /** Triggered when precisely reaching the top position */
    reachTop: [];
    /** Triggered when leaving the top position */
    leaveTop: [];
    /** Triggered when reaching the bottom */
    bottom: [isBottom: boolean];
    /** Triggered when precisely reaching the bottom position */
    reachBottom: [];
    /** Triggered when leaving the bottom position */
    leaveBottom: [];
    /** Triggered when reaching any edge */
    edge: [isTop: boolean, isBottom: boolean, edge: ScrollbarEdgeType];
};
export interface ScrollbarExpose extends ConstrExpose<HTMLDivElement, object> {}
export interface ScrollbarSlots {
    /** Default scrollbar content slot */
    default?(props?: Record<string, unknown>): VNode[];
}
export type ScrollbarClasses = {
    /** Root element classes */
    main: ConstrClass;
};