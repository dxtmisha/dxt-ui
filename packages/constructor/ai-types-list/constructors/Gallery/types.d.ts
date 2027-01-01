// md5:2c79cb87789a0a20e1adba4b844c93aa true
import type { ConstrClass } from '@dxtmiha/functional';

/** Component includes required for the Gallery. @keywords gallery components */
export type GalleryComponents = ButtonComponentInclude & CarouselComponentInclude & CollageBarComponentInclude & GalleryThumbnailsComponentInclude & IconComponentInclude & ImageZoomComponentInclude & WindowComponentInclude;

/** Events emitted by the Gallery. @keywords gallery emits events */
export type GalleryEmits = ModelEmitsOpen & ModelEmitsSelected<number> & {
    change: [
        selected: number,
        item: GalleryItem | undefined
    ];
    window: [
        options: WindowEmitOptions
    ];
    zoom: [
        zoom: number
    ];
};

/** Public methods exposed by the Gallery. @keywords gallery expose api */
export interface GalleryExpose {
    /** Opens the gallery, optionally at a 1-based index. @keywords open gallery */
    toOpen(index?: number): void;
    /** Closes the gallery. @keywords close gallery */
    toClose(): void;
    /** Returns whether the gallery is open. @keywords open state */
    getOpen(): boolean;
    /** Returns the 1-based selected index. @keywords selected index */
    getSelected(): number;
    /** Selects an image by its 1-based index. @keywords select image */
    setSelected(selected: number): void;
    /** Shows the next image. @keywords next image */
    next(): void;
    /** Shows the previous image. @keywords previous image */
    previous(): void;
    /** Increases the scale by one step. @keywords zoom in */
    zoomIn(): void;
    /** Decreases the scale by one step. @keywords zoom out */
    zoomOut(): void;
    /** Restores the initial scale. @keywords reset zoom */
    resetZoom(): void;
}

/** Slots exposed by the Gallery. @keywords gallery slots */
export interface GallerySlots {
    /** Control slot for custom toolbar controls. @keywords control slot */
    control?(props: GallerySlotControl): any;
    /** Caption slot for custom image captions. @keywords caption slot */
    caption?(props: GallerySlotCaption): any;
}

/** CSS class names for Gallery subclasses. @keywords gallery classes */
export type GalleryClasses = {
    main: ConstrClass;
    window: string;
    body: string;
    toolbar: string;
    counter: string;
    actions: string;
    download: string;
    zoomOut: string;
    zoomReset: string;
    zoomIn: string;
    hide: string;
    close: string;
    carousel: string;
    slide: string;
    file: string;
    imageZoom: string;
    caption: string;
    galleryThumbnails: string;
};