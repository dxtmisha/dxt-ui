// md5:0caeae0cfc059c4ddfe216407f292ece true
type FormattedGeoPropsToken = {};
/** Props for FormattedGeo, accepting locale, country, language, or currency code. @keywords FormattedGeo props locale country language currency code */
export type FormattedGeoPropsBasic = {
    /** Country, language, or currency code, or full locale (e.g. "VN", "vi", "vi-VN", "VND"). @keywords value locale country language currency code */
    value?: string;
    /** Name type to display. @keywords type country language currency name display */
    type?: FormattedGeoType;
    /** Whether to format the displayed value. @keywords formatting format display */
    formatting?: boolean;
    /** Fallback text when the code has no matching name. @keywords fallback invalid value text code */
    valueInvalid?: string;
    /** Language for the displayed name. @keywords language locale name display */
    language?: string;
};
/** Props for FormattedGeo including design token properties. @keywords FormattedGeo props design tokens */
export type FormattedGeoProps = FormattedGeoPropsBasic & FormattedGeoPropsToken;
/** Default values for FormattedGeo props. @keywords FormattedGeo defaults default props */
export declare const defaultsFormattedGeo: {
    type: "country";
    formatting: boolean;
    valueInvalid: string;
};