// md5:5082d051aa07835a2f6f898c5f26c0bc true
type ImageCropPropsToken = {
    disabled?: boolean;
    readonly?: boolean;
};
/** Image crop component basic properties. @keywords image, crop, properties */
export type ImageCropPropsBasic<Image extends ImagePropsBasic = ImagePropsBasic, CropArea extends CropAreaPropsBasic = CropAreaPropsBasic> = CropAreaPropsInclude<CropArea> & ImagePropsInclude<Image> & ModelProps<CropAreaCoordinator> & {
    /** Initial or current crop coordinates [top, right, bottom, left]. */
    value?: CropAreaCoordinator;
    /** Alternative text for the image. */
    alt?: string;
};
/** Image crop component properties. @keywords image, crop, props */
export type ImageCropProps = ImageCropPropsBasic & ImageCropPropsToken;
/** Default property values for image crop. @keywords image, crop, defaults */
export declare const defaultsImageCrop: {};