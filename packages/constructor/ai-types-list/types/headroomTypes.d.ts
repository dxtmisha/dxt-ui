// md5:364dd8caa3afbfc4b59621cf77977dd4 true
import type { ElementOrWindow } from '@dxtmisha/functional-basic';
/** Configuration options for Headroom component. @keywords headroom, props, options */
export type HeadroomPropsInclude = {
    /** Target scrolling element or selector. */
    scrollElement?: ElementOrWindow | string;
    /** Hide element on scroll down and reveal on scroll up. */
    disappears?: boolean;
    /** Transformation threshold in pixels. */
    transformThreshold?: number;
};
/** Scroll state and transformation metrics emitted by Headroom. @keywords headroom, event, payload, metrics */
export type HeadroomEventItem = {
    value: number;
    disappearsValue: number;
    isSticky: boolean;
    transformThreshold: number;
    transformValue: number;
    transformPercent: number;
    valueDifference: number;
};
/** Event emission signatures for Headroom. @keywords headroom, emits, events */
export type HeadroomEmitsInclude = {
    headroomScroll: [event: HeadroomEventItem];
    headroomSticky: [event: HeadroomEventItem];
};
/** Exposed methods and properties for Headroom. @keywords headroom, expose, api */
export type HeadroomExposeInclude = {
    /** Returns whether the element is currently sticky. @keywords sticky, state */
    isSticky: () => boolean;
    /** Returns current scroll and transform metrics. @keywords metrics, values */
    getValues: () => HeadroomEventItem;
    /** Recalculates and updates headroom positioning. @keywords update, recalculate */
    update: () => void;
};
/** Element bounding metrics relative to the scroll container. @keywords headroom, rect, bounds */
export type HeadroomElementRect = {
    /** Element height in pixels. */
    height: number;
    /** Element top offset relative to scroll container in pixels. */
    top: number;
};