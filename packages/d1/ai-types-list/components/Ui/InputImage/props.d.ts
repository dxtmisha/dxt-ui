// md5:39d23b287bd5b46c2bfad76802e36090 true
import { type InputImagePropsBasic } from '@dxtmisha/constructor/InputImage';

/** Available property values. @keywords properties, size */
export declare const propsValues: {
    size: string[];
};
type PropsToken = {
    disabled?: boolean;
    readonly?: boolean;
    size?: 'sm' | 'md' | 'lg';
};
/** Input image component properties. @keywords input, image, props */
export type InputImageProps = InputImagePropsBasic<ActionsProps, DropzoneProps, FieldCounterProps, FieldLabelProps, FieldMessageProps, IconProps, ImageCropProps> & PropsToken;
/** Default property values. @keywords defaults */
export declare const defaults: Record<never, never>;