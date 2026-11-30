// md5:43ad17e8813ed170b58446787ec38b38 true
type CropAreaPropsToken = {
    readonly?: boolean;
    disabled?: boolean;
    disabledTop?: boolean;
    disabledRight?: boolean;
    disabledBottom?: boolean;
    disabledLeft?: boolean;
};
export type CropAreaPropsBasic = ModelProps<CropAreaCoordinator> & FieldStepProps & {
    /** Initial coordinate values [top, right, bottom, left] @keywords coordinates */
    value?: CropAreaCoordinator;
    /** Tab index order @keywords tabindex, accessibility */
    tabindex?: number | string;
    /** HTML tag of the wrapper element @keywords tag, element */
    tag?: string;
};
/** Crop area component properties @keywords crop, area, properties */
export type CropAreaProps = CropAreaPropsBasic & CropAreaPropsToken;
/** Default property values for crop area @keywords defaults, crop */
export declare const defaultsCropArea: {
    min: number;
    step: number;
    tag: string;
};