// md5:088dccf805e80db5228ea19a6549e778 true
export type FieldCounterPropsToken = {};
/** Base counter properties @keywords field counter props */
export type FieldCounterPropsBasic = TextCharacterLimitPropsInclude & TextCharacterRemainingPropsInclude & {
    /** Current counter value */
    counter?: string | number;
    /** Maximum allowed length */
    maxlength?: string | number;
    /** Remaining characters threshold for screen reader announcements */
    maxlengthOnce?: string | number;
    /** Counter template with [c] and [m] placeholders and trusted HTML */
    template?: string;
    id?: string;
};
export type FieldCounterProps = FieldCounterPropsBasic & FieldCounterPropsToken;
/** Default FieldCounter property values @keywords field counter defaults */
export declare const defaultsFieldCounter: {};