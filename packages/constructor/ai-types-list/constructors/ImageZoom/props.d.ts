// md5:a095920e0a2ddcdd8281da0e5d43e7e7 true
import type { ConstrBind } from '@dxtmisha/functional';
type ImageZoomPropsToken = {
    disabled?: boolean;
};
/** Base properties for ImageZoom, configuring image source, zoom limits, step, gestures, labels, and control buttons @keywords ImageZoom props zoom scale image controls */
export type ImageZoomPropsBasic<Button extends ButtonPropsBasic = ButtonPropsBasic, Icon extends IconPropsBasic = IconPropsBasic, Image extends ImagePropsBasic = ImagePropsBasic> = ImagePropsInclude<Image> & AriaLabelPropsInclude & TextZoomAreaPropsInclude & TextZoomInPropsInclude & TextZoomOutPropsInclude & TextZoomResetPropsInclude & {
    /** Alternative text for the image @keywords alt image accessibility */
    alt?: string;
    /** Disables zooming, panning, and control buttons @keywords disabled zoom controls */
    disabled?: boolean;
    /** Current zoom scale, with 1 fitting the image to the viewport @keywords zoom scale viewport */
    zoom?: number;
    /** Zoom scale bound through v-model @keywords modelZoom v-model zoom */
    modelZoom?: number;
    /** Minimum allowed zoom scale @keywords minZoom minimum scale */
    minZoom?: number;
    /** Maximum allowed zoom scale @keywords maxZoom maximum scale */
    maxZoom?: number;
    /** Scale change per zoom-in or zoom-out step @keywords zoomStep step scale */
    zoomStep?: number;
    /** Scale applied by double click or double tap @keywords doubleClickZoom double click tap */
    doubleClickZoom?: number;
    /** Enables mouse wheel and trackpad zooming @keywords wheel zoom trackpad */
    wheel?: boolean;
    /** Shows zoom control buttons @keywords showControls buttons zoom */
    showControls?: boolean;
    /** Icon for the zoom-in button @keywords iconZoomIn zoom in icon */
    iconZoomIn?: IconValue<Icon>;
    /** Icon for the zoom-out button @keywords iconZoomOut zoom out icon */
    iconZoomOut?: IconValue<Icon>;
    /** Icon for the reset zoom button @keywords iconZoomReset reset icon */
    iconZoomReset?: IconValue<Icon>;
    /** Additional attributes for the zoom-in button @keywords buttonZoomInAttrs button attrs */
    buttonZoomInAttrs?: ConstrBind<Button>;
    /** Additional attributes for the zoom-out button @keywords buttonZoomOutAttrs button attrs */
    buttonZoomOutAttrs?: ConstrBind<Button>;
    /** Additional attributes for the reset button @keywords buttonZoomResetAttrs button attrs */
    buttonZoomResetAttrs?: ConstrBind<Button>;
};
export type ImageZoomProps = ImageZoomPropsBasic & ImageZoomPropsToken;
/** Default ImageZoom property values @keywords defaults ImageZoom zoom controls */
export declare const defaultsImageZoom: {
    minZoom: number;
    maxZoom: number;
    zoomStep: number;
    doubleClickZoom: number;
    wheel: boolean;
    showControls: boolean;
    iconZoomIn: string;
    iconZoomOut: string;
    iconZoomReset: string;
};
export {};