// md5:c05936bfaec3b883823c62adf1912f6d true
export type FieldMessagePropsToken = {};
/** Basic props for the FieldMessage component. @keywords FieldMessage, message, helper, warning, validation */
export type FieldMessagePropsBasic<FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic> = FieldCounterPropsInclude<FieldCounter> & SkeletonPropsInclude & {
    /** Whether to force show the message. */
    forceShow?: boolean;
    /** Whether to render trusted message strings as HTML. */
    hasHtmlCode?: boolean;
    /** Whether the field is disabled. */
    disabled?: boolean;
    /** Helper message text. */
    helperMessage?: string;
    /** Warning message text. */
    warningMessage?: string;
    /** Validation message text. */
    validationMessage?: string;
    /** Unique ID for the helper message. */
    helperId?: string;
    /** Unique ID for the warning message. */
    warningId?: string;
    /** Unique ID for the validation message. */
    validationId?: string;
};
export type FieldMessageProps = FieldMessagePropsBasic & FieldMessagePropsToken;
export declare const defaultsFieldMessage: {};