// md5:dfac15fb7da5b02d88489737fc3eb57d true
type InputFilePropsToken = {
  disabled?: boolean;
  readonly?: boolean;
  appearance?: 'list' | 'compact' | 'tile';
};
/** Basic input file properties @keywords inputFile props basic appearance */
export type InputFilePropsBasic<Dropzone extends DropzonePropsBasic = DropzonePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, Icon extends IconPropsBasic = IconPropsBasic, InputFileDropzone extends InputFileDropzonePropsBasic = InputFileDropzonePropsBasic, InputFileItem extends InputFileItemPropsBasic = InputFileItemPropsBasic> = DropzonePropsInclude<Icon, Dropzone> & EnabledProps & Omit<FieldInputFileProps<InputFileValue>, 'minlength'> & FieldLabelPropsInclude<FieldLabel, FieldCounter> & FieldMessagePropsInclude<FieldMessage, FieldCounter> & InputFileDropzonePropsInclude<InputFileDropzone> & InputFileItemPropsInclude<InputFileItem> & ModelProps<InputFileValue> & SkeletonPropsInclude & TextFileLimitPropsInclude & TextFileWordsPropsInclude & {
  /** Allow cropping images in the file list @keywords crop image list */
  crop?: boolean;
  /** Ask for confirmation before deleting a file @keywords confirmDelete delete confirmation */
  confirmDelete?: boolean;
};
/** Incoming properties of the input file component @keywords inputFile props incoming */
export type InputFileProps = InputFilePropsBasic & InputFilePropsToken;
/** Default property values of the input file component @keywords defaults inputFile default values */
export declare const defaultsInputFile: {
  appearance: string;
  /** Allow selecting multiple files @keywords multiple files select */
  multiple: boolean;
  /** Confirm file deletion via dialog @keywords confirmDelete delete dialog */
  confirmDelete: boolean;
};