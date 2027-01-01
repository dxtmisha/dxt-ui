// md5:6b0e38e300ed1f2bed157a426a137100 true
type FormattedNamePropsToken = {};
/** Basic properties for formatted name. @keywords formatted name props basic */
export type FormattedNamePropsBasic = {
    /** Last name. @keywords last name family */
    last?: string;
    /** First name. @keywords first name given */
    first?: string;
    /** Middle name or patronymic. @keywords surname middle patronymic */
    surname?: string;
    /** Shorten names to initials. @keywords short initials abbreviate */
    short?: boolean;
    /** Whether to format the value. @keywords formatting format value */
    formatting?: boolean;
    /** Text shown for empty or invalid value. @keywords invalid empty fallback placeholder */
    valueInvalid?: string;
    /** Language for formatting. @keywords language locale */
    language?: string;
};
/** Incoming properties for formatted name. @keywords formatted name props */
export type FormattedNameProps = FormattedNamePropsBasic & FormattedNamePropsToken;
/** Default property values. @keywords formatted name defaults */
export declare const defaultsFormattedName: {
    formatting: boolean;
    valueInvalid: string;
};
export {};