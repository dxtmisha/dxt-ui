// md5:37053dedd9674b681234a893d3a4c44a true
import type { VNode } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';
export type ScrollbarComponents = {};
/** Scrollbar component emitted events @keywords scrollbar, emits, events, scroll, edge */
export type ScrollbarEmits = {
    /** Emitted when reaching the top */
    top: [isTop: boolean];
    /** Emitted when precisely reaching the top position */
    reachTop: [];
    /** Emitted when leaving the top position */
    leaveTop: [];
    /** Emitted when reaching the bottom */
    bottom: [isBottom: boolean];
    /** Emitted when precisely reaching the bottom position */
    reachBottom: [];
    /** Emitted when leaving the bottom position */
    leaveBottom: [];
    /** Emitted when reaching any edge */
    edge: [isTop: boolean, isBottom: boolean, edge: ScrollbarEdgeType];
};
export interface ScrollbarExpose {}
/** Scrollbar component slots @keywords scrollbar, slots */
export interface ScrollbarSlots {
    /** Default scrollbar content slot */
    default?(props?: Record<string, unknown>): VNode[];
}
export type ScrollbarClasses = {
    /** Root element classes */
    main: ConstrClass;
};