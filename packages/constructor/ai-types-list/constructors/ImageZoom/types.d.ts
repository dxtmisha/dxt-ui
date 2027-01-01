// md5:c5bf43679b1558a9a99cd0427678fcf9 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Components required for ImageZoom to work. @keywords image zoom components dependencies */
export type ImageZoomComponents = ButtonComponentInclude & ImageComponentInclude;
/** Events emitted by ImageZoom. @keywords image zoom emits events zoom */
export type ImageZoomEmits = {
    'zoom': [detail: ImageZoomDetail];
    'update:zoom': [zoom: number];
    'update:modelZoom': [zoom: number];
};
/** Public methods exposed by ImageZoom for controlling scale and position. @keywords image zoom expose api methods */
export interface ImageZoomExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Returns the current scale. @keywords zoom scale get */
    getZoom(): number;
    /** Checks whether the image is currently zoomed. @keywords zoomed check state */
    isZoomed(): boolean;
    /** Sets the scale to the given value. @keywords zoom scale set */
    setZoom(zoom: number): void;
    /** Increases the scale by one step. @keywords zoom in increase */
    zoomIn(): void;
    /** Decreases the scale by one step. @keywords zoom out decrease */
    zoomOut(): void;
    /** Restores the initial scale and position. @keywords reset restore initial */
    reset(): void;
}
/** Slots provided by ImageZoom. @keywords image zoom slots default controls */
export interface ImageZoomSlots {
    default?(props: ImageZoomSlotData): any;
    controls?(props: ImageZoomSlotData): any;
}
/** CSS class names for ImageZoom elements. @keywords image zoom classes css */
export type ImageZoomClasses = {
    main: ConstrClass;
    viewport: string;
    content: string;
    image: string;
    controls: string;
    zoomOut: string;
    zoomReset: string;
    zoomIn: string;
};