// md5:8dfd502c28b056bf9dbab96b97d7296f true
type FieldCounterPropsToken = {};
/** Base counter properties. @keywords field counter props base counter maxlength template */
export type FieldCounterPropsBasic = TextCharacterLimitPropsInclude & TextCharacterRemainingPropsInclude & {
    /** Current counter value. @keywords counter value current */
    counter?: string | number;
    /** Maximum allowed length. @keywords maxlength maximum length limit */
    maxlength?: string | number;
    /** Remaining-character threshold at which screen readers start announcing. @keywords maxlength screen reader announcement threshold */
    maxlengthOnce?: string | number;
    /** Counter template using [c] and [m] placeholders with trusted HTML. @keywords template counter placeholders HTML */
    template?: string;
    /** Unique element identifier. @keywords id unique identifier element */
    id?: string;
};
export type FieldCounterProps = FieldCounterPropsBasic & FieldCounterPropsToken;
/** Default values for counter properties. @keywords defaults FieldCounter counter */
export declare const defaultsFieldCounter: {};