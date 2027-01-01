// md5:976d0ad021f5c13ea42a92f64d6e77ce true
export declare class GeoInstance {
    /** Initializes current location and related geo data. @keywords geo constructor init location */
    constructor();
    /** Returns full geo data for the current country. @keywords geo get current country data */
    get(): GeoItemFull;
    /** Sets the current location code and optionally persists it. @keywords geo set location code save */
    set(code?: string, save?: boolean): this;
    /** Returns true when the current country lies in the Southern Hemisphere. @keywords geo southern hemisphere check */
    isSouthernHemisphere(): boolean;
    /** Returns full geo data for a country code (language, country, or both). @keywords geo getByCode lookup country code */
    getByCode(code?: string): GeoItemFull;
    /** Returns the geo item matching a language-country code, or undefined. @keywords geo getByCodeFull language country lookup */
    getByCodeFull(code?: string): GeoItem | undefined;
    /** Returns the geo item for a country code, or undefined. @keywords geo getByCountry lookup country */
    getByCountry(country?: string): GeoItem | undefined;
    /** Returns the geo item for a language code, or undefined. @keywords geo getByLanguage lookup language */
    getByLanguage(language?: string): GeoItem | undefined;
    /** Returns the climatic belt of the current country. @keywords geo climate belt */
    getClimate(): GeoClimate;
    /** Returns the current country code. @keywords geo country code */
    getCountry(): string;
    /** Returns the first day of the week for the current country. @keywords geo first day week */
    getFirstDay(): string;
    /** Returns the Earth hemisphere ('north' or 'south') of the current country. @keywords geo hemisphere north south */
    getHemisphere(): GeoHemisphere;
    /** Returns processed geo data including the current language. @keywords geo item data language @note Deprecated: use get() instead. */
    getItem(): GeoItemFull;
    /** Returns the current language code. @keywords geo language code */
    getLanguage(): string;
    /** Returns the full list of available countries. @keywords geo list countries all */
    getList(): GeoItem[];
    /** Returns the current location string. @keywords geo location string */
    getLocation(): string;
    /** Returns the country code parsed from the current location. @keywords geo location country code */
    getLocationCountry(): string;
    /** Returns the language code parsed from the current location. @keywords geo location language code */
    getLocationLanguage(): string;
    /** Returns the geographic world region of the current country. @keywords geo region world */
    getRegion(): GeoRegion;
    /** Returns the meteorological season for the current country at a date, inverted in the Southern Hemisphere. @keywords geo season date hemisphere */
    getSeason(date?: Date): GeoSeason;
    /** Returns the standard language-country string representation. @keywords geo standard format language country */
    getStandard(): string;
    /** Returns the current time zone offset in minutes. @keywords geo timezone offset minutes */
    getTimezone(): number;
    /** Returns the time-of-day period ('morning', 'day', 'evening', 'night') for a date. @keywords geo time of day morning evening night */
    getTimeOfDay(date?: Date): GeoTimeOfDay;
    /** Returns the time zone offset as a formatted string (e.g. '+03:00'), optionally only when explicitly configured. @keywords geo timezone format offset string */
    getTimezoneFormat(configuredOnly?: boolean): string;
    /** Sets the default time zone offset in minutes. @keywords geo timezone set offset */
    setTimezone(timezone: number): this;
    /** Sets the default location code value or resolver function. @keywords geo set default value location provider */
    setValueDefault(code?: string | (() => string | undefined)): this;
    /** Adds or updates country geo data, merging with an existing entry when present. @keywords geo add country data merge */
    add(country: string, item?: Partial<GeoItem>): this;
    /** Adds or updates multiple countries in the geo list. @keywords geo add list countries bulk */
    addList(list?: Record<string, Partial<GeoItem>>): this;
    /** Finds full geo data by country code. @keywords geo find country lookup @note Deprecated: use getByCode() instead. */
    find(code?: string): GeoItemFull;
    /** Converts a geo item into its standard language-country string representation. @keywords geo toStandard convert format language country */
    toStandard(item?: GeoItem, language?: string, raw?: boolean): string;
}