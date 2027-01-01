// md5:3f41cfc31503f5ca0198fa4cb47636ae true
/** Design token properties for FormattedList. @keywords FormattedList tokens */
type FormattedListPropsToken = {};
/** Basic properties for FormattedList. @keywords FormattedList props basic */
export type FormattedListPropsBasic = {
    /** List items. @keywords value items list */
    value?: readonly string[];
    /** Relation between items: conjunction, disjunction, or units. @keywords type conjunction disjunction units */
    type?: FormattedListType;
    /** Conjunction length format. @keywords format conjunction length */
    format?: FormattedListFormat;
    /** Whether to format the value. @keywords formatting format value */
    formatting?: boolean;
    /** Text displayed for an empty or invalid value. @keywords valueInvalid invalid empty fallback */
    valueInvalid?: string;
    /** Language used for formatting. @keywords language locale */
    language?: string;
};
/** Incoming properties for FormattedList. @keywords FormattedList props */
export type FormattedListProps = FormattedListPropsBasic & FormattedListPropsToken;
/** Default values for FormattedList properties. @keywords FormattedList defaults */
export declare const defaultsFormattedList: {
    type: "conjunction";
    format: "long";
    formatting: boolean;
    valueInvalid: string;
};