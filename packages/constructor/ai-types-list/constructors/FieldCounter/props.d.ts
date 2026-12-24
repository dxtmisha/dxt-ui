// md5:5a93b8bb8f8b3da6c017d0ec5e68019d true
type FieldCounterPropsToken = {
    dir?: boolean;
};
/** Base counter properties. @keywords field counter base props */
export type FieldCounterPropsBasic = TextCharacterLimitPropsInclude & TextCharacterRemainingPropsInclude & {
    /** Current counter value. @keywords counter value */
    counter?: string | number;
    /** Maximum allowed length. @keywords maxlength limit */
    maxlength?: string | number;
    /** Number of remaining characters at which screen reader starts announcing. @keywords maxlengthOnce screen reader remaining */
    maxlengthOnce?: string | number;
    /** Counter template with [c] and [m] placeholders and trusted HTML. @keywords template counter placeholders */
    template?: string;
    /** Unique element identifier. @keywords id identifier */
    id?: string;
};
export type FieldCounterProps = FieldCounterPropsBasic & FieldCounterPropsToken;
/** Default value for property. @keywords defaults field counter */
export declare const defaultsFieldCounter: {};