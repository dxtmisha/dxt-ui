// md5:f6af93254c94e154707e94a89f06d05e true
import type { NumberOrString } from '@dxtmisha/functional';

type FormattedNumberPropsToken = {};

/** Basic properties for FormattedNumber. @keywords formatted-number, props */
export type FormattedNumberPropsBasic = {
    /** Value to format. */
    value?: NumberOrString;
    /** Currency code for formatting. */
    currency?: string;
    /** Unit of measurement. */
    unit?: string;
    /** Whether to format the value. */
    formatting?: boolean;
    /** Language for formatting. */
    language?: string;
};

/** FormattedNumber component properties. @keywords formatted-number, props */
export type FormattedNumberProps = FormattedNumberPropsBasic & FormattedNumberPropsToken;

/** Default values for FormattedNumber properties. @keywords formatted-number, defaults */
export declare const defaultsFormattedNumber: {
    formatting: boolean;
};