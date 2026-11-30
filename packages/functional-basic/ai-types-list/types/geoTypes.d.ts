// md5:5a5b76c440eb854735599153d1a908e5 true
export type GeoDate = 'full' | 'datetime' | 'date' | 'year-month' | 'year' | 'month' | 'day' | 'day-month' | 'time' | 'hour-minute' | 'hour' | 'minute' | 'second';
/** First day of week code (0 = Sunday, 1 = Monday, 5 = Friday, 6 = Saturday). @keywords first_day weekday */
export type GeoFirstDay = 1 | 6 | 5 | 0;
/** Default first day of the week ('Mo' = Monday). @keywords first_day default */
export declare const GEO_DEFAULT_FIRST_DAY = "Mo";
export type GeoHours = '12' | '24';
export type GeoTimeZoneStyle = 'minute' | 'hour' | 'ISO8601' | 'RFC';
/** Geographic item interface for country, language, and locale formatting. @keywords geo country language locale */
export interface GeoItem {
    country: string;
    countryAlternative?: string[];
    language: string;
    languageAlternative?: string[];
    firstDay?: string | null;
    zone?: string | null;
    phoneCode?: string;
    phoneWithin?: string;
    phoneWithinSkip?: boolean;
    phoneMask?: string | string[];
    nameFormat?: 'fl' | 'fsl' | 'lf' | 'lsf' | string;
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
/** Extended geographic item with required fields. @keywords geo full location */
export interface GeoItemFull extends Omit<GeoItem, 'firstDay'> {
    standard: string;
    firstDay: string;
    location: string;
    locationCountry: string;
    locationLanguage: string;
}
/** Geographic flag item for country flag display. @keywords geo flag country */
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
/** Extended geographic flag item with national language information. @keywords geo flag national */
export interface GeoFlagNational extends GeoFlagItem {
    description: string;
    nationalLanguage: string;
    nationalCountry: string;
}
/** Phone configuration metadata for a country. @keywords phone metadata country mask */
export interface GeoPhoneValue {
    phone: number;
    within?: string;
    withinSkip?: boolean;
    mask: string[];
    value: string;
}
/** Node in the internal phone prefix tree (Trie). @keywords phone trie prefix map */
export interface GeoPhoneMap {
    items: GeoPhoneValue[];
    info: GeoPhoneValue | undefined;
    value: string | undefined;
    mask: string[];
    maskFull: string[];
    next: Record<string, GeoPhoneMap>;
}
/** Result of searching a country by phone number. @keywords phone search lookup */
export interface GeoPhoneMapInfo {
    item?: GeoPhoneMap;
    phone?: string;
}
/** Extended result of searching a country by phone number with formatted variants. @keywords phone lookup formatted */
export interface GeoPhoneMapInfoFull extends GeoPhoneMapInfo {
    full: string;
    format: string;
    mask: string;
    e164: string;
    digits: string;
}