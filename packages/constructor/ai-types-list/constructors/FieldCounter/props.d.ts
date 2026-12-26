// md5:b93abda29a3ba9e5517a0b660b7df3d6 true
/** Generated counter token properties */
type FieldCounterPropsToken = {
    dir?: boolean;
};
/** Base counter properties for a field counter component @keywords field counter base props */
export type FieldCounterPropsBasic = TextCharacterLimitPropsInclude & TextCharacterRemainingPropsInclude & TextCharacterWordsPropsInclude & {
    /** Current counter value @keywords counter value current */
    counter?: string | number;
    /** Maximum allowed length @keywords maxlength maximum length limit */
    maxlength?: string | number;
    /** Number of remaining characters at which the screen reader starts announcing @keywords maxlengthOnce screen reader announce remaining */
    maxlengthOnce?: string | number;
    /** Counter template supporting [c] and [m] placeholders with trusted HTML @keywords template placeholder html counter */
    template?: string;
    /** Unique element identifier @keywords id identifier unique */
    id?: string;
};
/** Incoming properties of the field counter component @keywords field counter props incoming */
export type FieldCounterProps = FieldCounterPropsBasic & FieldCounterPropsToken;
/** Default values for field counter properties @keywords defaults field counter */
export declare const defaultsFieldCounter: {};