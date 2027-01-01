// md5:381c981b23d8e0e64808ad1e100cf1b8 true
import type { NumberOrString } from '@dxtmisha/functional';
type FormattedFileSizePropsToken = {};
/** Basic properties for FormattedFileSize. @keywords FormattedFileSize props basic file size unit formatting language invalid value */
export type FormattedFileSizePropsBasic = {
    /** File size value. */
    value?: NumberOrString;
    /** Unit of the value. */
    unit?: FormattedFileSizeUnit;
    /** Whether to format the value. */
    formatting?: boolean;
    /** Text shown for an empty or invalid value. */
    valueInvalid?: string;
    /** Language used for formatting. */
    language?: string;
};
/** Incoming properties for FormattedFileSize. @keywords FormattedFileSize props incoming */
export type FormattedFileSizeProps = FormattedFileSizePropsBasic & FormattedFileSizePropsToken;
/** Default values for FormattedFileSize properties. @keywords FormattedFileSize defaults unit formatting valueInvalid */
export declare const defaultsFormattedFileSize: {
    unit: "byte";
    formatting: boolean;
    valueInvalid: string;
};
export {};