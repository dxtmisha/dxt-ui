// md5:c63a266991119a0429d08a9c784c29e6 true
import type { ConstrBind } from '@dxtmisha/functional';
/** Point or offset in CSS pixels. @keywords image zoom point offset coordinate */
export type ImageZoomPoint = {
    x: number;
    y: number;
};
/** Current zoom state passed to slots and events. @keywords image zoom detail state scale */
export type ImageZoomDetail = {
    /** Current scale, where 1 fits the viewport. */
    zoom: number;
    /** Minimum allowed scale. */
    minZoom: number;
    /** Maximum allowed scale. */
    maxZoom: number;
    /** Whether the image is scaled above the minimum. */
    zoomed: boolean;
};
/** Data passed to the ImageZoom slots. @keywords image zoom slot data actions */
export type ImageZoomSlotData = ImageZoomDetail & {
    /** Increases the scale by one step. */
    zoomIn(): void;
    /** Decreases the scale by one step. */
    zoomOut(): void;
    /** Restores the initial scale and position. */
    reset(): void;
};
/** Requirement for embedding the ImageZoom component. @keywords image zoom component include */
export type ImageZoomComponentInclude = {
    /** ImageZoom component configuration. */
    imageZoom?: object;
};
/** Properties for embedding the ImageZoom component inside another component. @keywords image zoom props include embed */
export type ImageZoomPropsInclude<ImageZoom extends ImageZoomPropsBasic = ImageZoomPropsBasic> = {
    /** Additional attributes passed to ImageZoom. */
    imageZoomAttrs?: ConstrBind<ImageZoom>;
};