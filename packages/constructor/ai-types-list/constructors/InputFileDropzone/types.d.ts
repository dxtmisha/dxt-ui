// md5:49ac089d93188612f3e2bdec290e510e true
import type { ConstrClass } from '@dxtmisha/functional';

export type InputFileDropzoneComponents = DropzoneComponentInclude & FieldLabelComponentInclude & FieldMessageComponentInclude;

export type InputFileDropzoneEmits = {
    /** Triggered when files are added. @keywords add, files, upload */
    add: [files: File[]];
    /** Triggered when files are rejected due to exceeding maximum size. @keywords reject, maxFileSize, validation */
    reject: [files: File[]];
};

export interface InputFileDropzoneExpose {
    /** Opens the native file picker dialog. @keywords open, file picker, dialog */
    open: () => void;
}

export interface InputFileDropzoneSlots extends LabelAlternativeSlots {
    /** Default slot for custom content rendering. @keywords default, slot */
    default?: (props: any) => any;
}

export type InputFileDropzoneClasses = {
    main: ConstrClass;
    body: string;
    dropzone: string;
};