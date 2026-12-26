// md5:0dac6ac409e2134c57039d8481762bed true
import { type ConstrClass, type ConstrExpose } from '@dxtmisha/functional';
export type ImageComponents = {};
/** Available image events. @keywords image events load error */
export type ImageEmits = {
    /** Emitted when the image source loads, including responsive candidates. @keywords image load source responsive */
    load: [image: ImageEventData];
    /** Emitted when the rendered image fails to load. @keywords image error load failure */
    error: [event: Event];
};
/** Exposed image methods and data. @keywords image expose methods data */
export type ImageExpose = ConstrExpose<HTMLDivElement, {
    /** Returns the current image type. @keywords image type current */
    getType: () => ImageTypeItem;
    /** Returns data for the current source, including the loaded responsive candidate. @keywords image data source responsive */
    getData: () => ImageEventItem;
}>;
export interface ImageSlots {}
export type ImageClasses = {
    /** Root element classes. @keywords image classes root */
    main: ConstrClass;
};