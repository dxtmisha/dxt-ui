// md5:4a0facbba9a82358b951ad960d0b9932 true
export type FieldMessagePropsToken = {};

/** Basic properties of the FieldMessage component. @keywords field message, props */
export type FieldMessagePropsBasic<FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic> = FieldCounterPropsInclude<FieldCounter> & SkeletonPropsInclude & {
    /** Force display the message. */
    forceShow?: boolean;
    /** Whether the message can contain HTML markup. */
    hasHtmlCode?: boolean;
    /** Whether the field is disabled. */
    disabled?: boolean;
    /** Helper message text. */
    helperMessage?: string;
    /** Warning message text. */
    warningMessage?: string;
    /** Validation message text. */
    validationMessage?: string;
    /** Unique identifier for the helper message element. */
    helperId?: string;
    /** Unique identifier for the warning message element. */
    warningId?: string;
    /** Unique identifier for the validation message element. */
    validationId?: string;
};

export type FieldMessageProps = FieldMessagePropsBasic & FieldMessagePropsToken;

/** Default property values for FieldMessage. @keywords field message, defaults */
export declare const defaultsFieldMessage: {};