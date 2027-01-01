// md5:52f13efc31ee1d5017f9c7ca6b4d059d true
/** Gallery image item with optional caption and download URL. @keywords gallery image caption download */
export type GalleryItem = GalleryThumbnailsItem & {
    /** Caption overlaid at the image bottom. */
    caption?: string;
    /** File URL for download; download button shows only when set. */
    download?: string;
};
/** Control slot data with a 1-based gallery opener. @keywords gallery slot control open */
export type GallerySlotControl = WindowControlItem & {
    /** Opens the gallery at the given 1-based index. */
    openAt(index: number): void;
};
/** Caption slot data with the selected image and 1-based index. @keywords gallery caption slot */
export type GallerySlotCaption = {
    /** Selected image. */
    item: GalleryItem;
    /** 1-based image index. */
    index: number;
};
/** Slide data with selection and render state. @keywords gallery slide lazy render */
export type GallerySlide = {
    /** Image data. */
    item: GalleryItem;
    /** 1-based image index. */
    index: number;
    /** Whether the slide is selected. */
    selected: boolean;
    /** Whether the slide image must be rendered. */
    near: boolean;
};