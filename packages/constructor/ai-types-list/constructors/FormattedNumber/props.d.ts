// md5:c9267024cf6410954205b040d0fbb03e true
import type { NumberOrString } from '@dxtmisha/functional';
type FormattedNumberPropsToken = {};
/** Basic properties for FormattedNumber. */
export type FormattedNumberPropsBasic = {
    value?: NumberOrString;
    currency?: string;
    unit?: string;
    formatting?: boolean;
    language?: string;
    /** Text shown when the value is not a number. */
    valueInvalid?: string;
};
/** Type describing incoming properties. */
export type FormattedNumberProps = FormattedNumberPropsBasic & FormattedNumberPropsToken;
/** Default value for property. */
export declare const defaultsFormattedNumber: {
    formatting: boolean;
    valueInvalid: string;
};