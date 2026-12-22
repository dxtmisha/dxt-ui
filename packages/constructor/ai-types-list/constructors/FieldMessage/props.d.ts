// md5:e6639368d1705ad11032df0c4f23fc02 true
/** Basic props for FieldMessage component, including counter, skeleton, and message state. @keywords FieldMessage props basic counter skeleton helper warning validation */
export type FieldMessagePropsBasic<FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic> = FieldCounterPropsInclude<FieldCounter> & SkeletonPropsInclude & {
    /** Whether to force show the message. @keywords force show message */
    forceShow?: boolean;
    /** Whether to render trusted message strings as HTML. @keywords html code render message */
    hasHtmlCode?: boolean;
    /** Whether the field is disabled. @keywords disabled field */
    disabled?: boolean;
    /** Helper message text. @keywords helper message text */
    helperMessage?: string;
    /** Warning message text. @keywords warning message text */
    warningMessage?: string;
    /** Validation message text. @keywords validation message text */
    validationMessage?: string;
    /** Unique ID for the helper message. @keywords helper id */
    helperId?: string;
    /** Unique ID for the warning message. @keywords warning id */
    warningId?: string;
    /** Unique ID for the validation message. @keywords validation id */
    validationId?: string;
};
export type FieldMessageProps = FieldMessagePropsBasic;
/** Default values for FieldMessage properties. @keywords FieldMessage defaults */
export declare const defaultsFieldMessage: {};