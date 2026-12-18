// md5:dc33bf4b2d16072c9625b09f5cbf4a08 true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type ImageCropComponents = ImageComponentInclude & CropAreaComponentInclude & ProgressComponentInclude;
export type ImageCropEmits = CropAreaEmitsInclude & ImageEmitsInclude & ModelEmits<CropAreaCoordinator>;
export interface ImageCropExpose extends ConstrExpose<HTMLDivElement, object> {
}
export interface ImageCropSlots {
    default?: (props?: Record<string, unknown>) => VNode[];
}
export type ImageCropClasses = {
    main: ConstrClass;
    body: string;
    image: string;
    cropArea: string;
    loading: string;
};