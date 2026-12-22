// md5:f250a65650f41c79fadcdcba5bb10319 true
/** Components required by ImageCrop to function. @keywords ImageCrop components includes */
export type ImageCropComponents = ImageComponentInclude & CropAreaComponentInclude & ProgressComponentInclude;
/** Events emitted by ImageCrop. @keywords ImageCrop events emits */
export type ImageCropEmits = CropAreaEmitsInclude & ImageEmitsInclude & ModelEmits<CropAreaCoordinator>;
/** Public API exposed by ImageCrop. @keywords ImageCrop expose api */
export interface ImageCropExpose extends ConstrExpose<HTMLDivElement, object> {
}
/** Slots available in ImageCrop. @keywords ImageCrop slots default */
export interface ImageCropSlots {
    /** Default slot. @keywords ImageCrop default slot */
    default?: (props?: Record<string, unknown>) => any;
}
/** CSS class names used by ImageCrop. @keywords ImageCrop classes styles */
export type ImageCropClasses = {
    main: ConstrClass;
    body: string;
    image: string;
    cropArea: string;
    loading: string;
};