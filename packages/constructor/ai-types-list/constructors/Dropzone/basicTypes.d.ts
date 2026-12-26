// md5:a0861a29c4cd5f7ee25927a1b28b058d true
/**
 * Dropzone component dependency registration. @keywords dropzone component include registration
 */
export type DropzoneComponentInclude = {
    dropzone?: object;
};
/**
 * Props for embedding Dropzone inside another component. @keywords dropzone props include embed
 */
export type DropzonePropsInclude<Icon extends IconPropsBasic = IconPropsBasic, Dropzone extends DropzonePropsBasic = DropzonePropsBasic> = {
    dropzoneLabel?: NumberOrString;
    dropzoneDescription?: NumberOrString;
    dropzoneIcon?: IconValue<Icon>;
    dropzoneAttrs?: ConstrBind<Dropzone>;
};