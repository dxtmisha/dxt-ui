// md5:91b2a41e38897849370528bb81ff92d3 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Components required for the gallery thumbnails to work. @keywords gallery thumbnails components include */
export type GalleryThumbnailsComponents = ImageComponentInclude;
/** Available events emitted by the gallery thumbnails. @keywords gallery thumbnails emits events change selected */
export type GalleryThumbnailsEmits = ModelEmitsSelected<number> & {
    change: [
        selected: number,
        item: GalleryThumbnailsItem | undefined
    ];
};
/** Public API of the gallery thumbnails component. @keywords gallery thumbnails expose selected index */
export interface GalleryThumbnailsExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Returns the 1-based selected index. @keywords gallery thumbnails get selected */
    getSelected(): number;
    /** Selects an image by its 1-based index. @keywords gallery thumbnails set selected */
    setSelected(selected: number): void;
}
/** Available slots of the gallery thumbnails. @keywords gallery thumbnails slots item */
export interface GalleryThumbnailsSlots {
    item?(props: GalleryThumbnailsSlotData): any;
}
/** CSS classes of the gallery thumbnails subclasses. @keywords gallery thumbnails classes main item image */
export type GalleryThumbnailsClasses = {
    /** Root element classes. @keywords gallery thumbnails main root classes */
    main: ConstrClass;
    item: string;
    image: string;
};