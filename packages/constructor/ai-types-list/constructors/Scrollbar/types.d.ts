// md5:b62ca7092a4ee14c0d0e6b892c066d44 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type ScrollbarComponents = {};
/** Events emitted by the Scrollbar component. @keywords scrollbar events emits top bottom edge reach */
export type ScrollbarEmits = {
    /** Triggered when reaching the top; provides whether the top is reached. */
    top: [isTop: boolean];
    /** Triggered when precisely reaching the top position. */
    reachTop: [];
    /** Triggered when leaving the top position. */
    leaveTop: [];
    /** Triggered when reaching the bottom; provides whether the bottom is reached. */
    bottom: [isBottom: boolean];
    /** Triggered when precisely reaching the bottom position. */
    reachBottom: [];
    /** Triggered when leaving the bottom position. */
    leaveBottom: [];
    /** Triggered when reaching any edge; provides top/bottom state and edge type. */
    edge: [isTop: boolean, isBottom: boolean, edge: ScrollbarEdgeType];
};
export interface ScrollbarExpose extends ConstrExpose<HTMLDivElement, object> {}
export interface ScrollbarSlots {
    /** Default scrollbar content slot. */
    default?(props?: Record<string, unknown>): any;
}
export type ScrollbarClasses = {
    /** Root element classes. */
    main: ConstrClass;
};