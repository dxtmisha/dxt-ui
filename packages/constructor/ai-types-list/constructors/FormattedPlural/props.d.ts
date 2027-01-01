// md5:a5da04769ca8406bc33edc7d9c3917fe true
import type { NumberOrString } from '@dxtmiha/functional';
type FormattedPluralPropsToken = {};
/** Basic properties for FormattedPlural @keywords formattedPlural, props, plural, i18n */
export type FormattedPluralPropsBasic = {
    /** Count to pluralize */
    value?: NumberOrString;
    /** Word forms in the order one|two|few|many|other|zero */
    words?: string;
    /** Whether to format the value */
    formatting?: boolean;
    /** Text shown instead of an empty or invalid value */
    valueInvalid?: string;
    /** Language for formatting */
    language?: string;
};
/** Incoming properties for FormattedPlural @keywords formattedPlural, props, plural */
export type FormattedPluralProps = FormattedPluralPropsBasic & FormattedPluralPropsToken;
/** Default values for FormattedPlural properties @keywords formattedPlural, defaults, formatting, valueInvalid */
export declare const defaultsFormattedPlural: {
    formatting: boolean;
    valueInvalid: string;
};