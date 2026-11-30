// md5:743cbda61c21f2a7e60dc49a6c1e0769 true
/** Prefix for flag icon names. @keywords flag icon prefix */
export declare const GEO_FLAG_ICON_NAME = "f";
/** Geographic information and flag icon manager. @keywords geo flag country language */
export declare class GeoFlag {
    /** Mapping of country codes to flag icon names. @keywords country flag map */
    static flags: Record<string, string>;
    /** Initializes the instance with an optional country/language code. @keywords constructor geo code */
    constructor(code?: string);
    /** Retrieves country information and flag data for a code. @keywords get country flag */
    get(code?: string): GeoFlagItem | undefined;
    /** Returns the current country code. @keywords get code */
    getCode(): string;
    /** Returns the flag icon identifier for a country code. @keywords flag icon identifier */
    getFlag(code?: string): string | undefined;
    /** Retrieves language information and associated flag data. @keywords get language flag */
    getLanguage(code?: string): GeoFlagItem | undefined;
    /** Returns a list of countries, optionally filtered by codes and sorted. @keywords country list */
    getList(codes?: readonly string[], sort?: boolean): GeoFlagItem[];
    /** Returns a list of languages, optionally filtered by codes and sorted. @keywords language list */
    getListLanguage(codes?: readonly string[], sort?: boolean): GeoFlagItem[];
    /** Returns countries with names in their national languages. @keywords national country names */
    getNational(codes?: readonly string[], sort?: boolean): GeoFlagNational[];
    /** Returns languages with their native/national names. @keywords national language names */
    getNationalLanguage(codes?: readonly string[], sort?: boolean): GeoFlagNational[];
    /** Updates the current country/language code. @keywords set code locale */
    setCode(code: string): this;
}