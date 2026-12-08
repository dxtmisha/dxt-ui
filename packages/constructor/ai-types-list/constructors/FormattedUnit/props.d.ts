// md5:5a5650ad6ffb26a41697ded24582540a true
import type { NumberOrString } from '@dxtmisha/functional';
type FormattedUnitPropsToken = {};
/** Basic properties for formatted unit display. @keywords unit, formatting, props */
export type FormattedUnitPropsBasic = {
    /** Value to format. */
    value?: NumberOrString;
    /** Unit of measurement. */
    unit?: string;
    /** Whether to format the value. */
    formatting?: boolean;
    /** Language for formatting. */
    language?: string;
};
/** Component properties for FormattedUnit. @keywords unit, formatted, props */
export type FormattedUnitProps = FormattedUnitPropsBasic & FormattedUnitPropsToken;
/** Default properties for FormattedUnit. @keywords defaults, formatted unit */
export declare const defaultsFormattedUnit: {
    formatting: boolean;
};