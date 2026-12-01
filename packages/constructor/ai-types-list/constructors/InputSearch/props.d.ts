// md5:4979aa55a02f265d9a7c755989a7d9f3 true
export type InputSearchPropsToken = {};
/** Base properties for search input component. @keywords input search props basic */
export type InputSearchPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Field extends FieldPropsBasic = FieldPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = FieldPropsInclude<Icon, Field, FieldLabel, FieldMessage, FieldCounter, Progress> & TextSearchPropsInclude & Omit<FieldBasicProps<string>, 'type'> & FieldLengthProps & FieldUxProps & {
    /** HTML input type. @keywords input type search */
    type?: 'search' | 'text';
    /** Minimum number of characters to trigger search. @keywords min query search trigger */
    minQuery?: number;
    /** Debounce delay in milliseconds before search is triggered. @keywords debounce delay search */
    delay?: number;
};
export type InputSearchProps = InputSearchPropsBasic & InputSearchPropsToken;
/** Default property values for search input component. @keywords defaults input search */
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