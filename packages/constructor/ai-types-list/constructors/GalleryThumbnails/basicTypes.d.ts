// md5:1d7bdc754edc60577c46f4b486a1ede0 true
import type { ConstrBind } from '@dxtmisha/functional';
/** Gallery thumbnail item data @keywords gallery thumbnail image */
export type GalleryThumbnailsItem = {
    /** Full-size image source */
    image: string;
    /** Preview source; falls back to `image` when absent */
    thumbnail?: string;
    /** Alternative text */
    alt?: string;
    /** Unique image key */
    key?: string | number;
};
/** Slot data for a gallery thumbnail @keywords gallery thumbnail slot */
export type GalleryThumbnailsSlotData = {
    /** Image data */
    item: GalleryThumbnailsItem;
    /** 1-based index */
    index: number;
    /** Whether selected */
    selected: boolean;
};
/** GalleryThumbnails component include configuration @keywords gallery thumbnails include */
export type GalleryThumbnailsComponentInclude = {
    /** GalleryThumbnails config */
    galleryThumbnails?: object;
};
/** Props for embedding GalleryThumbnails in another component @keywords gallery thumbnails props include */
export type GalleryThumbnailsPropsInclude<GalleryThumbnails extends GalleryThumbnailsPropsBasic = GalleryThumbnailsPropsBasic> = {
    /** Additional attributes passed to GalleryThumbnails */
    galleryThumbnailsAttrs?: ConstrBind<GalleryThumbnails>;
};