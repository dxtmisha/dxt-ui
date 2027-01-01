// md5:2fc3b17b7c6c982c3c1f0f535adaa229 true
export type InputFileValueItem = FieldFileValue & {
    /** Upload status shown on the list item. @keywords input file status upload item */
    status?: InputFileItemStatusType;
    /** Upload progress: `true` for indeterminate or progress settings. @keywords input file loading progress */
    loading?: ProgressPropsInclude['loading'];
};
/** InputFile value: list of files. @keywords input file value files list */
export type InputFileValue = InputFileValueItem[];