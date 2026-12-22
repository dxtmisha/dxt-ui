// md5:c86cd2306ceeea3e1523335cc63e56ac true
type InputSearchPropsToken = {};
/** InputSearch component properties combining field, UX, and search configuration. @keywords input search field props configuration */
export type InputSearchPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Field extends FieldPropsBasic = FieldPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = FieldPropsInclude<Icon, Field, FieldLabel, FieldMessage, FieldCounter, Progress> & TextSearchPropsInclude & Omit<FieldBasicProps<string>, 'type'> & FieldLengthProps & FieldUxProps & {
    /** HTML input type, search or text. @keywords input type search text */
    type?: 'search' | 'text';
    /** Minimum characters required to trigger search. @keywords minQuery minimum query threshold search */
    minQuery?: number;
    /** Debounce delay in milliseconds before triggering search. @keywords delay debounce milliseconds search timing */
    delay?: number;
};
/** Input search component incoming properties. @keywords input search props incoming */
export type InputSearchProps = InputSearchPropsBasic & InputSearchPropsToken;
/** Default values for InputSearch properties. @keywords defaults input search configuration */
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