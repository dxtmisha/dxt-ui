// md5:1805dab9ead0d6c97fe00a62ad9d33e5 true
type InputLanguagePropsToken = {};
/** Basic properties of the InputLanguage component. @keywords input language props basic */
export type InputLanguagePropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Field extends FieldPropsBasic = FieldPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic, Menu extends MenuPropsBasic = MenuPropsBasic, SelectValue extends SelectValuePropsBasic = SelectValuePropsBasic> = InputCountryPropsBasic<Icon, Field, FieldLabel, FieldMessage, FieldCounter, Progress, Menu, SelectValue>;
export type InputLanguageProps = InputLanguagePropsBasic & InputLanguagePropsToken;
export declare const defaultsInputLanguage: {
    highlightLengthStart: number;
    showSearch: boolean;
    filterMode: boolean;
    iconShow: boolean;
};