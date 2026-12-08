// md5:b7ea10b35c0ba94ee88250a109ddaf9d true
import { type ImageCropPropsBasic } from '@dxtmisha/constructor/ImageCrop';

export declare const propsValues: {};

type PropsToken = {
    disabled?: boolean;
    readonly?: boolean;
};

/** Image crop component properties contract. @keywords image, crop, properties, props */
export type ImageCropProps = ImageCropPropsBasic<ImageProps, CropAreaProps> & PropsToken;

/** Default property values for image crop component. @keywords image, crop, defaults */
export declare const defaults: Record<never, never>;