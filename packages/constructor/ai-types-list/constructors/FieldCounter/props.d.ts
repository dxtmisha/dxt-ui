// md5:80a1aa00e8a1c90fc8afe0af1a15c6e8 true
export type FieldCounterPropsToken = {};
export type FieldCounterPropsBasic = TextCharacterLimitPropsInclude & TextCharacterRemainingPropsInclude & {
  /** Current counter value. */
  counter?: string | number;
  /** Maximum allowed length. */
  maxlength?: string | number;
  /** Remaining character count threshold for screen reader announcement. */
  maxlengthOnce?: string | number;
  /** Template for formatting counter display. */
  template?: string;
  /** Unique element identifier. */
  id?: string;
};
/** Properties for the field counter component. @keywords field, counter, limit, character */
export type FieldCounterProps = FieldCounterPropsBasic & FieldCounterPropsToken;
/** Default property values for field counter. @keywords field, counter, defaults */
export declare const defaultsFieldCounter: {};