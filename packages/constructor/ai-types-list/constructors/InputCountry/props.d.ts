// md5:131614192e152d9d38906a96da082fa8 true
type InputCountryPropsToken = {};
/** Props for the InputCountry component extending Select with country-specific options. @keywords InputCountry props basic country select phone code */
export type InputCountryPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Field extends FieldPropsBasic = FieldPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic, Menu extends MenuPropsBasic = MenuPropsBasic, SelectValue extends SelectValuePropsBasic = SelectValuePropsBasic> = Omit<SelectPropsBasic<Icon, Field, FieldLabel, FieldMessage, FieldCounter, Progress, Menu, SelectValue>, 'option'> & {
    /** Filter countries by ISO 3166-1 alpha-2 codes. @keywords list countries filter */
    list?: string[];
    /** Show phone calling code. @keywords showPhoneCode phone code */
    showPhoneCode?: boolean;
    /** Starting length for search highlighting. @keywords highlightLengthStart search highlight */
    highlightLengthStart?: number;
    /** Show selected flag icon inside the field. @keywords iconShow flag icon */
    iconShow?: boolean;
    /** Display language. @keywords language locale */
    language?: string;
};
export type InputCountryProps = InputCountryPropsBasic & InputCountryPropsToken;
/** Default values for InputCountry props. @keywords defaultsInputCountry defaults */
export declare const defaultsInputCountry: {
    highlightLengthStart: number;
    showSearch: boolean;
    filterMode: boolean;
    iconShow: boolean;
};