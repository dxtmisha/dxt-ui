// md5:997450ae56f19d263fbdb1a018fac8a1 true
import type { ConstrBind } from '@dxtmisha/functional';
type GalleryThumbnailsPropsToken = {};
/** Basic properties of the GalleryThumbnails component @keywords gallery thumbnails component props images selection */
export type GalleryThumbnailsPropsBasic<Image extends ImagePropsBasic = ImagePropsBasic> = ControlProps & AriaLabelPropsInclude & ModelPropsSelected<number | string, number> & TextSlidePropsInclude & TextThumbnailsPropsInclude & {
    /** Gallery images @keywords image list */
    list?: GalleryThumbnailsItem[];
    /** 1-based selected image index @keywords selected index */
    selected?: number | string;
    /** Additional attributes for each thumbnail image @keywords image attrs thumbnail */
    imageAttrs?: ConstrBind<Image>;
};
/** Incoming component properties @keywords gallery thumbnails props */
export type GalleryThumbnailsProps = GalleryThumbnailsPropsBasic & GalleryThumbnailsPropsToken;
/** Default property values @keywords gallery thumbnails defaults */
export declare const defaultsGalleryThumbnails: {
    control: boolean;
};