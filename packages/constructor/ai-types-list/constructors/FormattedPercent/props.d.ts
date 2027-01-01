// md5:b74520afdfd839d5d1557825e6b00db5 true
import type { NumberOrString } from '@dxtmisha/functional';
type FormattedPercentPropsToken = {};
/** Basic properties for FormattedPercent. @keywords formatted percent props basic value ratio formatting */
export type FormattedPercentPropsBasic = {
    /** Percentage value: 25 means 25%. @keywords value percent percentage */
    value?: NumberOrString;
    /** Treat value as fraction: 0.25 means 25%. @keywords ratio fraction value */
    ratio?: boolean;
    /** Maximum digits after decimal point. @keywords fractionDigits digits decimal precision */
    fractionDigits?: number;
    /** Whether to format the value. @keywords formatting format */
    formatting?: boolean;
    /** Text shown for empty or invalid value. @keywords valueInvalid invalid fallback empty */
    valueInvalid?: string;
    /** Formatting language. @keywords language locale */
    language?: string;
};
/** Incoming properties for FormattedPercent. @keywords formatted percent props */
export type FormattedPercentProps = FormattedPercentPropsBasic & FormattedPercentPropsToken;
/** Default values for FormattedPercent properties. @keywords defaults formatted percent default fractionDigits formatting valueInvalid */
export declare const defaultsFormattedPercent: {
    fractionDigits: number;
    formatting: boolean;
    valueInvalid: string;
};