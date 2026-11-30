// md5:18323511727218d9fc750a44314b50e0 true
import type { VNode } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';

/** Components required for image crop functionality. @keywords image crop components */
export type ImageCropComponents = ImageComponentInclude & CropAreaComponentInclude & ProgressComponentInclude;

/** Event emitters supported by the image crop component. @keywords image crop emits events */
export type ImageCropEmits = CropAreaEmitsInclude & ImageEmitsInclude & ModelEmits<CropAreaCoordinator>;

export interface ImageCropExpose {}

export interface ImageCropSlots {
    /** Default slot for rendering inner content. @keywords slot default */
    default?: (props?: Record<string, unknown>) => VNode[];
}

/** CSS class configuration for the image crop component elements. @keywords image crop classes styles */
export type ImageCropClasses = {
    main: ConstrClass;
    body: string;
    image: string;
    cropArea: string;
    loading: string;
};