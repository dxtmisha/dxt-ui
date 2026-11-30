// md5:5fc7bc308396a2c2c206479fa4db0a93 true
type InputFileItemPropsToken = {
  selected?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  appearance?: 'list' | 'compact' | 'tile';
  status?: 'uploading' | 'uploaded' | 'error' | 'idle';
};
/** Base properties for the input file item component. @keywords input, file, item, props */
export type InputFileItemPropsBasic<Button extends ButtonPropsBasic = ButtonPropsBasic, Image extends ImagePropsBasic = ImagePropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic, ImageCrop extends ImageCropPropsBasic = ImageCropPropsBasic> = EnabledProps & ImagePropsInclude<Image> & ImageCropPropsInclude<ImageCrop> & ProgressPropsInclude<Progress> & ButtonPropsInclude<Button> & SkeletonPropsInclude & TextCropPropsInclude & TextDeleteConfirmPropsInclude & TextDeletePropsInclude & TextErrorPropsInclude & TextLoadingFilePropsInclude & TextRetryPropsInclude & TextUploadSuccessPropsInclude & {
  /** Selected state. */
  selected?: boolean;
  /** File data value. */
  value?: FieldFileValue;
  /** File instance. */
  file?: File;
  /** Enables image cropping. */
  crop?: boolean;
  /** Shows confirmation dialog before deletion. */
  confirmDelete?: boolean;
  /** Icon for crop button. */
  iconCrop?: string;
  /** Icon for delete button. */
  iconDelete?: string;
  /** Icon for retry button. */
  iconRetry?: string;
  /** Icon for success status. */
  iconSuccess?: string;
  /** Icon for error status. */
  iconError?: string;
  /** Icon for warning status. */
  iconWarning?: string;
};
/** Input file item component properties. @keywords input, file, item, props */
export type InputFileItemProps = InputFileItemPropsBasic & InputFileItemPropsToken;
/** Default property values for the input file item component. @keywords input, file, defaults */
export declare const defaultsInputFileItem: {
  appearance: string;
  status: string;
  /** Shows confirmation dialog before deletion. */
  confirmDelete: boolean;
  /** Enables image cropping. */
  crop: boolean;
};