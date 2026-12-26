// md5:4baee69e88d051ab55ffd7cc86d54055 true
/** Token-based properties for InputSearch. @keywords input search tokens theme */
type InputSearchPropsToken = {};
/** Base properties for InputSearch component. @keywords input search field icon validation debounce */
export type InputSearchPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Field extends FieldPropsBasic = FieldPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = FieldPropsInclude<Icon, Field, FieldLabel, FieldMessage, FieldCounter, Progress> & TextSearchPropsInclude & Omit<FieldBasicProps<string>, 'type'> & FieldLengthProps & FieldUxProps & {
    /** HTML input type. @keywords input type search text */
    type?: 'search' | 'text';
    /** Minimum number of characters required to trigger a search. @keywords minQuery search characters length */
    minQuery?: number;
    /** Debounce delay in milliseconds before the search triggers. @keywords delay debounce ms search */
    delay?: number;
};
/** Incoming properties of InputSearch component. @keywords input search props */
export type InputSearchProps = InputSearchPropsBasic & InputSearchPropsToken;
/** Default values for InputSearch properties. @keywords input search defaults */
export declare const defaultsInputSearch: {
    type: string;
    autocomplete: string;
    autocapitalize: string;
    autocorrect: string;
    spellcheck: boolean;
    enterKeyHint: string;
    inputMode: string;
    icon: string;
    minQuery: number;
    delay: number;
};