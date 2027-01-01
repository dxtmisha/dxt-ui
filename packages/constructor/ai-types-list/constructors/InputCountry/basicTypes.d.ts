// md5:31e49e3b5c08dfac79bcd73563f873fb true
/** Exposed methods shared by InputCountry and derived country/language includes. @keywords InputCountry expose items shared */
export declare const INPUT_COUNTRY_EXPOSE_ITEMS: readonly ComponentIncludeExposeItem[];

/** Interface describing which components need to be connected for InputCountry to work. @keywords InputCountry component include config */
export type InputCountryComponentInclude = {
    /** InputCountry component configuration. */
    inputCountry?: object;
};

/** Exposed API returned by InputCountryInclude. @keywords InputCountry include expose API */
export interface InputCountryExposeInclude extends InputCountryExpose {
    /** Returns the underlying InputCountry component instance. @keywords getInputCountryElement instance getter */
    getInputCountryElement(): ConstrBind<InputCountryExpose> | undefined;
}

/** Shared parent properties forwarded to an embedded InputCountry component. @keywords InputCountry props include parent attrs */
export type InputCountryPropsInclude<InputCountry extends InputCountryPropsBasic = InputCountryPropsBasic> = {
    /** Additional attributes forwarded to InputCountry. */
    inputCountryAttrs?: ConstrBind<InputCountry>;
};