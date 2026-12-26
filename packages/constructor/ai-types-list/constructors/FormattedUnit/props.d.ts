// md5:4bb832400da3570e56565f6325efb6d6 true
import type { NumberOrString } from '@dxtmisha/functional';
type FormattedUnitPropsToken = {};
/** Basic properties for FormattedUnit component @keywords formatted unit props basic */
export type FormattedUnitPropsBasic = {
    /** Value to format */
    value?: NumberOrString;
    /** Unit of measurement */
    unit?: string;
    /** Whether to format the value */
    formatting?: boolean;
    /** Text shown instead of a value that is not a number */
    valueInvalid?: string;
    /** Language for formatting */
    language?: string;
};
/** Incoming properties for FormattedUnit @keywords formatted unit props */
export type FormattedUnitProps = FormattedUnitPropsBasic & FormattedUnitPropsToken;
/** Default values for FormattedUnit properties @keywords formatted unit defaults */
export declare const defaultsFormattedUnit: {
    formatting: boolean;
    valueInvalid: string;
};
export {};