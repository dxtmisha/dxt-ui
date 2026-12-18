// md5:a5619bdf18a8dd3d783d2e036c6a26c4 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type InputImageComponents = ActionsComponentInclude & DropzoneComponentInclude & FieldLabelComponentInclude & FieldMessageComponentInclude & ImageCropComponentInclude;
export type InputImageEmits = FieldBasicEmits<FieldFileValue>;
/** Exposed methods and properties for InputImage @keywords expose, open, clear */
export interface InputImageExpose extends FieldBasicExpose<FieldFileValue>, ConstrExpose<HTMLDivElement, object> {
    /** Opens the file selection dialog @keywords open, file */
    open: () => void;
    /** Clears the image and crop @keywords clear, reset */
    clear: () => void;
}
export interface InputImageSlots extends LabelAlternativeSlots {
}
export type InputImageClasses = {
    main: ConstrClass;
    body: string;
    crop: string;
    dropzone: string;
    actions: string;
};