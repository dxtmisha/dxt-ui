// md5:9236133ace400eba171ac339b1750d55 true
export type { InputImageCounterType };
type InputImagePropsToken = {
    disabled?: boolean;
    readonly?: boolean;
};
/** Basic properties of the input image component. @keywords input image props basic */
export type InputImagePropsBasic<Actions extends ActionsPropsBasic = ActionsPropsBasic, Dropzone extends DropzonePropsBasic = DropzonePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, Icon extends IconPropsBasic = IconPropsBasic, ImageCrop extends ImageCropPropsBasic = ImageCropPropsBasic> = Omit<ActionsPropsInclude<Actions>, 'actionsList' | 'actionsSecondary'> & DropzonePropsInclude<Icon, Dropzone> & EnabledProps & FieldInputFileProps<InputImageItem> & FieldLabelPropsInclude<FieldLabel, FieldCounter> & FieldMessagePropsInclude<FieldMessage, FieldCounter> & ImageCropPropsInclude<ImageCrop> & ModelProps<InputImageItem> & SkeletonPropsInclude & TextCancelPropsInclude & TextChangePropsInclude & {
    /** Counter display mode. @keywords counter type display */
    counterType?: InputImageCounterType;
    /** Current crop coordinates [top, right, bottom, left]. @keywords crop coordinates area */
    crop?: CropAreaCoordinator;
    /** Maximum image dimension in pixels. @keywords max pixel dimension */
    maxPixel?: number;
    /** Upload button icon. @keywords upload icon button */
    iconUpload?: string;
    /** Close button icon. @keywords close icon button */
    iconClose?: string;
};
/** Incoming properties of the input image component. @keywords input image props */
export type InputImageProps = InputImagePropsBasic & InputImagePropsToken;
/** Default values for input image component properties. @keywords defaults input image */
export declare const defaultsInputImage: {
    accept: string;
    counterType: InputImageCounterType;
};