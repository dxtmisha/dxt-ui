// md5:2bec2f484f09f40e60e1c2b6bcb60857 true
/** Date format option in geographic context. @keywords geo date format */
export type GeoDate = 'full' | 'datetime' | 'date' | 'year-month' | 'year' | 'month' | 'day' | 'day-month' | 'time' | 'hour-minute' | 'hour' | 'minute' | 'second';
export type GeoFirstDay = 1 | 6 | 5 | 0;
/** Default first day of week ('Mo' = Monday). @keywords geo first day week default */
export declare const GEO_DEFAULT_FIRST_DAY = "Mo";
export type GeoHours = '12' | '24';
export type GeoTimeZoneStyle = 'minute' | 'hour' | 'ISO8601' | 'RFC';
/** Geographic item for country and language data. @keywords geo country language locale */
export interface GeoItem {
    country: string;
    countryAlternative?: string[];
    language: string;
    languageAlternative?: string[];
    firstDay?: string | null;
    /** Timezone identifier. @keywords geo timezone zone */
    zone?: string | null;
    phoneCode?: string;
    /** Domestic dialing code. @keywords geo phone domestic within */
    phoneWithin?: string;
    /** Skip within-symbol replacement in phone mask. @keywords geo phone mask within skip */
    phoneWithinSkip?: boolean;
    /** Phone number mask pattern(s). @keywords geo phone mask */
    phoneMask?: string | string[];
    /** Name format pattern. @keywords geo name format */
    nameFormat?: 'fl' | 'fsl' | 'lf' | 'lsf' | string;
    currency?: string;
    currencySymbol?: string;
    /** Measurement unit symbols or formats. @keywords geo units measurement */
    unit?: {
        'millimeter'?: string;
        'centimeter'?: string;
        'meter'?: string;
        'kilometer'?: string;
        'square-meter'?: string;
        'hectare'?: string;
        'gram'?: string;
        'kilogram'?: string;
        'tonne'?: string;
        'milliliter'?: string;
        'liter'?: string;
        'celsius'?: string;
        'kilometer-per-hour'?: string;
    };
}
/** Extended geographic item with required locale and location fields. @keywords geo locale location country language */
export interface GeoItemFull extends Omit<GeoItem, 'firstDay'> {
    standard: string;
    firstDay: string;
    location: string;
    /** Country code derived from current location. @keywords geo location country */
    locationCountry: string;
    /** Language code derived from current location. @keywords geo location language */
    locationLanguage: string;
}
/** Geographic flag item for country and language selection. @keywords geo flag country language locale */
export interface GeoFlagItem {
    language: string;
    languageCode: string;
    country: string;
    countryCode: string;
    standard: string;
    icon?: string;
    label: string;
    value: string;
    phoneCode?: string;
}
/** Geographic flag item with national language names. @keywords geo flag national language country */
export interface GeoFlagNational extends GeoFlagItem {
    description: string;
    nationalLanguage: string;
    nationalCountry: string;
}
/** Phone configuration metadata for a country. @keywords geo phone country metadata */
export interface GeoPhoneValue {
    phone: number;
    /** Domestic dialing rule code. @keywords geo phone within */
    within?: string;
    /** Skip within-symbol replacement in mask. @keywords geo phone mask within skip */
    withinSkip?: boolean;
    mask: string[];
    /** Country identifier (ISO 3166). @keywords geo country id */
    value: string;
}
/** Node in the internal phone prefix trie. @keywords geo phone trie prefix map */
export interface GeoPhoneMap {
    /** Items available in this tree branch. @keywords geo phone trie items */
    items: GeoPhoneValue[];
    /** Phone metadata when this node is a complete code. @keywords geo phone trie info */
    info: GeoPhoneValue | undefined;
    /** Country identifier for this node. @keywords geo phone trie value */
    value: string | undefined;
    /** Masks with substituted internal symbols. @keywords geo phone trie mask */
    mask: string[];
    /** Full masks including international code. @keywords geo phone trie mask full */
    maskFull: string[];
    /** Pointers to next digits in the search tree. @keywords geo phone trie next */
    next: Record<string, GeoPhoneMap>;
}
/** Result of country lookup by phone number. @keywords geo phone lookup result */
export interface GeoPhoneMapInfo {
    /** Found tree node with country and mask information. @keywords geo phone lookup node */
    item?: GeoPhoneMap;
    /** Remaining number after separating the country code. @keywords geo phone lookup remainder */
    phone?: string;
}
/** Extended phone lookup result with full and formatted numbers. @keywords geo phone lookup formatted e164 */
export interface GeoPhoneMapInfoFull extends GeoPhoneMapInfo {
    /** Full phone number (digits only). @keywords geo phone full */
    full: string;
    /** Formatted phone number according to mask. @keywords geo phone format */
    format: string;
    /** Phone number formatted with mask. @keywords geo phone mask */
    mask: string;
    /** Phone number in E.164 format. @keywords geo phone e164 */
    e164: string;
    /** Digits-only phone number. @keywords geo phone digits */
    digits: string;
}