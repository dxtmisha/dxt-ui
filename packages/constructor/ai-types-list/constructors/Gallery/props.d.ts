// md5:f69b16358f7fefd5eb45261e0ba9a83b true
import type { ConstrBind } from '@dxtmisha/functional';
type GalleryPropsToken = {};
/** Basic Gallery component properties. @keywords gallery props basic */
export type GalleryPropsBasic<Button extends ButtonPropsBasic = ButtonPropsBasic, Carousel extends CarouselPropsBasic = CarouselPropsBasic, Icon extends IconPropsBasic = IconPropsBasic, ImageZoom extends ImageZoomPropsBasic = ImageZoomPropsBasic, GalleryThumbnails extends GalleryThumbnailsPropsBasic = GalleryThumbnailsPropsBasic, Window extends WindowPropsBasic = WindowPropsBasic, CollageBar extends CollageBarPropsBasic = CollageBarPropsBasic> = CarouselPropsInclude<Carousel> & GalleryThumbnailsPropsInclude<GalleryThumbnails> & ImageZoomPropsInclude<ImageZoom> & WindowPropsInclude<Window> & AriaLabelPropsInclude & ModelPropsSelected<number | string, number> & TextDownloadPropsInclude & TextGalleryCounterPropsInclude & TextGalleryPropsInclude & TextHidePropsInclude & TextSlidePropsInclude & TextZoomInPropsInclude & TextZoomOutPropsInclude & TextZoomResetPropsInclude & {
    /** Gallery images. @keywords gallery images list */
    list?: GalleryItem[];
    /** Whether the viewer is open. */
    open?: boolean;
    /** Open state bound via v-model. */
    modelOpen?: boolean;
    /** 1-based selected image index. */
    selected?: number | string;
    /** Loop from last image to first. */
    loop?: boolean;
    /** Show previous/next arrows. */
    showArrows?: boolean;
    /** Show position counter. */
    showCounter?: boolean;
    /** Show thumbnail strip. */
    showThumbnails?: boolean;
    /** Enable zooming and controls; false disables both. */
    showZoomControls?: boolean;
    /** Show download button on each item; downloads current display. */
    showDownload?: boolean;
    /** Show interface hide button. */
    showHideButton?: boolean;
    /** Idle delay in ms before hiding UI; 0 disables. */
    hideDelay?: number | string;
    /** Maximum image scale. */
    maxZoom?: number;
    /** Scale change per zoom step. */
    zoomStep?: number;
    /** Extra CollageBar bottom bar attributes. */
    collageBarAttrs?: ConstrBind<CollageBar>;
    /** Close button icon. */
    iconClose?: IconValue<Icon>;
    /** Hide button icon. */
    iconHide?: IconValue<Icon>;
    /** Download button icon. */
    iconDownload?: IconValue<Icon>;
    /** Zoom-in button icon. */
    iconZoomIn?: IconValue<Icon>;
    /** Zoom-out button icon. */
    iconZoomOut?: IconValue<Icon>;
    /** Zoom reset button icon. */
    iconZoomReset?: IconValue<Icon>;
    /** Extra close Button attributes. */
    buttonCloseAttrs?: ConstrBind<Button>;
    /** Extra hide Button attributes. */
    buttonHideAttrs?: ConstrBind<Button>;
    /** Extra download Button attributes. */
    buttonDownloadAttrs?: ConstrBind<Button>;
    /** Extra zoom-in Button attributes. */
    buttonZoomInAttrs?: ConstrBind<Button>;
    /** Extra zoom-out Button attributes. */
    buttonZoomOutAttrs?: ConstrBind<Button>;
    /** Extra zoom reset Button attributes. */
    buttonZoomResetAttrs?: ConstrBind<Button>;
};
/** Gallery incoming properties. @keywords gallery props */
export type GalleryProps = GalleryPropsBasic & GalleryPropsToken;
/** Default Gallery property values. @keywords gallery defaults */
export declare const defaultsGallery: {
    showArrows: boolean;
    showCounter: boolean;
    showThumbnails: boolean;
    showZoomControls: boolean;
    showHideButton: boolean;
    hideDelay: number;
    maxZoom: number;
    zoomStep: number;
    iconClose: string;
    iconDownload: string;
    iconHide: string;
    iconZoomIn: string;
    iconZoomOut: string;
    iconZoomReset: string;
};