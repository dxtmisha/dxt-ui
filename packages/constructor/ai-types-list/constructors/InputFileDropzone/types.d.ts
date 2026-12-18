// md5:129aeff3738e288f871045b7262fd4b0 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type InputFileDropzoneComponents = DropzoneComponentInclude & FieldLabelComponentInclude & FieldMessageComponentInclude;
export type InputFileDropzoneEmits = {
    /** Triggered when files are added @keywords file, dropzone, add */
    add: [files: File[]];
    /** Triggered when files are rejected due to exceeding maxFileSize @keywords file, dropzone, reject, maxFileSize */
    reject: [files: File[]];
};
export interface InputFileDropzoneExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Open file picker dialog @keywords file, picker, open */
    open: () => void;
}
export interface InputFileDropzoneSlots extends LabelAlternativeSlots {
    default?: (props: any) => any;
}
export type InputFileDropzoneClasses = {
    main: ConstrClass;
    body: string;
    dropzone: string;
};