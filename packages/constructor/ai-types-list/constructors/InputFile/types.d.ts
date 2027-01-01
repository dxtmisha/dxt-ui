// md5:669f17d38173a0aff8b07299f7495cb8 true
export type InputFileComponents = FieldLabelComponentInclude & FieldMessageComponentInclude & InputFileDropzoneComponentInclude & InputFileItemComponentInclude;
/** Available events for the file input component. @keywords inputFile events emits add reject delete retry crop */
export type InputFileEmits = FieldBasicEmits<InputFileValue> & {
    /** Files were added to the list. @keywords add files list */
    add: [items: InputFileValueItem[]];
    /** Files were rejected due to maxFileSize or maxlength limits. @keywords reject files size limit */
    reject: [files: File[]];
    /** A file was removed from the list. @keywords delete remove file list */
    delete: [item: InputFileValueItem];
    /** A retry upload was requested for a file. @keywords retry upload file */
    retry: [item: InputFileValueItem];
    /** The crop area of an image was changed. @keywords crop image area */
    crop: [item: InputFileValueItem];
};
/** Exposed public API of the file input component. @keywords inputFile expose api open */
export interface InputFileExpose extends FieldBasicExpose<InputFileValue>, ConstrExpose<HTMLDivElement, object> {
    /** Opens the file selection dialog. @keywords open dialog select file */
    open: () => void;
}
/** Available slots for the file input component. @keywords inputFile slots dropzone default */
export interface InputFileSlots extends LabelAlternativeSlots {
    /** Content of the drop zone. @keywords dropzone default slot content */
    default?(props: any): any;
}
export type InputFileClasses = {
    main: ConstrClass;
    dropzone: string;
    list: string;
    item: string;
};