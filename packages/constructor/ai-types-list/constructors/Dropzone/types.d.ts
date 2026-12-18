// md5:2d8fec90fa147865b95fec18102a8256 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type DropzoneComponents = IconComponentInclude;
export type DropzoneEmits = FieldValueEmits<FileList | undefined> & ModelEmitsFiles;
/** Exposed methods and element reference for Dropzone @keywords dropzone, expose, open, clear */
export interface DropzoneExpose extends ConstrExpose<HTMLLabelElement, object> {
    /** Open file picker dialog @keywords open, file, dialog */
    open: () => void;
    /** Clear selected files @keywords clear, reset, files */
    clear: () => void;
}
export interface DropzoneSlots extends LabelSlots, DescriptionSlots {}
export type DropzoneClasses = {
    /** Main container class */
    main: ConstrClass;
    input: string;
};