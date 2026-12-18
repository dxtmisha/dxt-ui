// md5:0a0fcd68a5f657c9babc9bb60d009f31 true
import { type ConstrClass, type ConstrExpose } from '@dxtmisha/functional';
export type ImageComponents = {};
/** Image component events @keywords image, events, emits, load */
export type ImageEmits = {
    /** Emitted when the image source loads, including selected responsive candidates @keywords load, image, responsive */
    load: [
        image: ImageEventData
    ];
};
/** Exposed image component properties and methods @keywords image, expose, type, data */
export type ImageExpose = ConstrExpose<HTMLDivElement, {
    /** Current image type @keywords image, type, getter */
    getType: () => ImageTypeItem;
    /** Current source data, including the loaded responsive candidate @keywords image, data, source, getter */
    getData: () => ImageEventItem;
}>;
export interface ImageSlots {
}
export type ImageClasses = {
    main: ConstrClass;
};