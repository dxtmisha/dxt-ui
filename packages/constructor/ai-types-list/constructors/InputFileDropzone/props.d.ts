// md5:bf9447183327177845d26753cca15ecb true
type InputFileDropzonePropsToken = {
  disabled?: boolean;
  readonly?: boolean;
};
/** Basic input file dropzone props, including accepted file types, multiple selection, and max file size. @keywords input file dropzone base props accept multiple maxFileSize */
export type InputFileDropzonePropsBasic<Dropzone extends DropzonePropsBasic = DropzonePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, Icon extends IconPropsBasic = IconPropsBasic> = DropzonePropsInclude<Icon, Dropzone> & EnabledProps & FieldLabelPropsInclude<FieldLabel, FieldCounter> & FieldMessagePropsInclude<FieldMessage, FieldCounter> & SkeletonPropsInclude & TextDropzonePropsInclude & {
  /** Accepted file types (MIME types and extensions). @keywords accept mime types extensions */
  accept?: string;
  /** Allow selecting multiple files. @keywords multiple selection */
  multiple?: boolean;
  /** Maximum file size in bytes. @keywords max file size bytes limit */
  maxFileSize?: number;
};
/** Incoming input file dropzone props. @keywords input file dropzone props */
export type InputFileDropzoneProps = InputFileDropzonePropsBasic & InputFileDropzonePropsToken;
/** Default values for InputFileDropzone props. @keywords input file dropzone defaults */
export declare const defaultsInputFileDropzone: {};
export {};