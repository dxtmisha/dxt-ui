// md5:5e5e9bc6f6da9715759fce63a350658b true
/** Geographic item containing country/language codes, locale, phone, currency, and units. @keywords geo country language phone currency unit */
export interface GeoItem {
  country: string;
  countryAlternative?: string[];
  language: string;
  languageAlternative?: string[];
  /** First day of week. */
  firstDay?: string | null;
  /** Timezone identifier. */
  zone?: string | null;
  region?: GeoRegion;
  hemisphere?: GeoHemisphere;
  climate?: GeoClimate;
  phoneCode?: string;
  /** Domestic dialing code. */
  phoneWithin?: string;
  /** Skip replacing the phoneWithin symbol in the mask. */
  phoneWithinSkip?: boolean;
  /** Phone mask pattern(s). */
  phoneMask?: string | string[];
  /** Name format pattern. */
  nameFormat?: 'fl' | 'fsl' | 'lf' | 'lsf' | string;
  currency?: string;
  currencySymbol?: string;
  /** Localized measurement unit labels. */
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
/** Extended geographic item with required locale, first day, and location fields. @keywords geo locale location firstDay */
export interface GeoItemFull extends Omit<GeoItem, 'firstDay'> {
  standard: string;
  firstDay: string;
  /** Current location string. */
  location: string;
  /** Country code derived from location. */
  locationCountry: string;
  /** Language code derived from location. */
  locationLanguage: string;
}
/** Geographic flag item for country flag display. @keywords geo flag country language icon */
export interface GeoFlagItem {
  language: string;
  languageCode: string;
  country: string;
  countryCode: string;
  standard: string;
  icon?: string;
  /** Display label. */
  label: string;
  /** Selection value. */
  value: string;
  phoneCode?: string;
}
/** Extended geographic flag item with national language information. @keywords geo flag national language */
export interface GeoFlagNational extends GeoFlagItem {
  /** Description in the national language. */
  description: string;
  nationalLanguage: string;
  nationalCountry: string;
}
/** Phone configuration metadata for a country. @keywords geo phone metadata country mask */
export interface GeoPhoneValue {
  phone: number;
  /** Internal dialing rule code. */
  within?: string;
  /** Skip replacing the within symbol in the mask. */
  withinSkip?: boolean;
  mask: string[];
  /** Country identifier (ISO 3166). */
  value: string;
}
/** Node in the internal phone prefix tree (Trie). @keywords geo phone trie prefix tree mask */
export interface GeoPhoneMap {
  /** Items available in this tree branch. */
  items: GeoPhoneValue[];
  /** Phone metadata when this node is a complete code. */
  info: GeoPhoneValue | undefined;
  /** Country identifier for this node. */
  value: string | undefined;
  /** Masks with substituted internal symbols. */
  mask: string[];
  /** Full masks including the international code. */
  maskFull: string[];
  /** Child nodes for the next phone digits. */
  next: Record<string, GeoPhoneMap>;
}
/** Result of searching a country by phone number. @keywords geo phone search result */
export interface GeoPhoneMapInfo {
  /** Found tree node with country and mask information. */
  item?: GeoPhoneMap;
  /** Remaining phone digits after the country code. */
  phone?: string;
}
/** Extended country-search result with full and formatted phone values. @keywords geo phone search full format e164 */
export interface GeoPhoneMapInfoFull extends GeoPhoneMapInfo {
  full: string;
  format: string;
  mask: string;
  e164: string;
  digits: string;
}
export type GeoDate = 'full' | 'datetime' | 'date' | 'year-month' | 'year' | 'month' | 'day' | 'day-month' | 'time' | 'hour-minute' | 'hour' | 'minute' | 'second';
export type GeoRegion = 'europe' | 'asia' | 'middle-east' | 'africa' | 'north-america' | 'south-america' | 'oceania' | 'antarctica';
export type GeoHemisphere = 'north' | 'south';
export type GeoClimate = 'equatorial' | 'tropical' | 'subtropical' | 'arid' | 'temperate' | 'polar';
export type GeoSeason = 'winter' | 'spring' | 'summer' | 'autumn';
export type GeoTimeOfDay = 'morning' | 'day' | 'evening' | 'night';
/** Default world region. @keywords geo default region */
export declare const GEO_DEFAULT_REGION: GeoRegion;
/** Default Earth hemisphere. @keywords geo default hemisphere */
export declare const GEO_DEFAULT_HEMISPHERE: GeoHemisphere;
/** Default climatic belt. @keywords geo default climate */
export declare const GEO_DEFAULT_CLIMATE: GeoClimate;
/** First day of week code: 0=Sunday, 1=Monday, 5=Friday, 6=Saturday. @keywords geo first day week */
export type GeoFirstDay = 1 | 6 | 5 | 0;
/** Default first day of the week ('Mo' = Monday). @keywords geo default first day week */
export declare const GEO_DEFAULT_FIRST_DAY = "Mo";
export type GeoHours = '12' | '24';
export type GeoTimeZoneStyle = 'minute' | 'hour' | 'ISO8601' | 'RFC';