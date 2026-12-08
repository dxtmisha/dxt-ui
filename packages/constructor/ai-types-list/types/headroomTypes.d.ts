// md5:5c070d1d11aba5a8648afb9150c88f95 true
import type { ElementOrWindow } from '@dxtmisha/functional-basic';

/** Configuration properties for Headroom @keywords headroom, props, scroll */
export type HeadroomPropsInclude = {
    /** Target scrolling element or window */
    scrollElement?: ElementOrWindow | string;
    /** Hide element on scroll down and reveal on scroll up */
    disappears?: boolean;
    /** Transform threshold in pixels for transformation calculations */
    transformThreshold?: number;
};

/** Headroom scroll metrics snapshot and state @keywords headroom, event, metrics, transform */
export type HeadroomEventItem = {
    /** Current scroll position in pixels */
    value: number;
    /** Disappears top offset in pixels */
    disappearsValue: number;
    /** Whether sticky state is active */
    isSticky: boolean;
    /** Transform threshold in pixels */
    transformThreshold: number;
    /** Current transform offset in pixels */
    transformValue: number;
    /** Normalized transform progress from 0 to 1 */
    transformPercent: number;
    /** Scroll delta between previous and current positions */
    valueDifference: number;
};

/** Headroom event listener signatures @keywords headroom, emits, scroll, sticky */
export type HeadroomEmitsInclude = {
    /** Triggered when scroll container scrolls */
    headroomScroll: [event: HeadroomEventItem];
    /** Triggered when sticky state changes */
    headroomSticky: [event: HeadroomEventItem];
};

/** Public API methods exposed by Headroom @keywords headroom, expose, api */
export type HeadroomExposeInclude = {
    /** Check whether sticky state is currently active @keywords sticky, state */
    isSticky: () => boolean;
    /** Return current headroom scroll and transform metrics snapshot @keywords snapshot, metrics, values */
    getValues: () => HeadroomEventItem;
    /** Recalculate scroll metrics and synchronize DOM state @keywords update, recalculate, dom */
    update: () => void;
};

export type HeadroomElementRect = {
    /** Element height in pixels */
    height: number;
    /** Element top offset relative to scroll container in pixels */
    top: number;
};