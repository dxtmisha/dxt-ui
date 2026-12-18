// md5:abc2bf8a834410d8b3fee53f8c4ededf true
/** Manages geographic location, language, and timezone data. @keywords geo, location, country, language, timezone, locale */
export declare class GeoInstance {
    /** Initializes location and related geographic data. @keywords init, constructor, geo */
    constructor();
    /** Gets full geographic data for the current country. @keywords get, current, country, geo */
    get(): GeoItemFull;
    /** Updates the current location code and optionally persists it to storage. @keywords set, update, location, save, locale */
    set(code?: string, save?: boolean): this;
    /** Gets full geographic data by language-country, country, or language code. @keywords find, getByCode, lookup, locale */
    getByCode(code?: string): GeoItemFull;
    /** Gets geo item by combined language-country code. @keywords getByCodeFull, locale, language-country */
    getByCodeFull(code?: string): GeoItem | undefined;
    /** Gets geo item by country code. @keywords getByCountry, country, lookup */
    getByCountry(country?: string): GeoItem | undefined;
    /** Gets geo item by language code. @keywords getByLanguage, language, lookup */
    getByLanguage(language?: string): GeoItem | undefined;
    /** Gets the current country code. @keywords getCountry, country, code */
    getCountry(): string;
    /** Gets the first day of the week for the current country. @keywords getFirstDay, week, calendar, country */
    getFirstDay(): string;
    /** Gets processed geo data including the current language (deprecated: use get()). @keywords getItem, deprecated, geo */
    getItem(): GeoItemFull;
    /** Gets the current language code. @keywords getLanguage, language, code */
    getLanguage(): string;
    /** Gets the full list of available countries. @keywords getList, countries, list, all */
    getList(): GeoItem[];
    /** Gets the current location string. @keywords getLocation, location, locale */
    getLocation(): string;
    /** Gets the country code extracted from the current location. @keywords getLocationCountry, country, location */
    getLocationCountry(): string;
    /** Gets the language code extracted from the current location. @keywords getLocationLanguage, language, location */
    getLocationLanguage(): string;
    /** Gets the current locale in standard language-country format. @keywords getStandard, standard, locale, format */
    getStandard(): string;
    /** Gets the current timezone offset in minutes. @keywords getTimezone, timezone, offset, minutes */
    getTimezone(): number;
    /** Gets the formatted timezone offset string (e.g., '+03:00'), optionally returning empty if unset. @keywords getTimezoneFormat, timezone, format, utc */
    getTimezoneFormat(configuredOnly?: boolean): string;
    /** Updates the default timezone offset in minutes. @keywords setTimezone, timezone, offset */
    setTimezone(timezone: number): this;
    /** Sets the default location code or resolver function. @keywords setValueDefault, default, fallback, resolver */
    setValueDefault(code?: string | (() => string | undefined)): this;
    /** Adds or merges country geo data into the list. @keywords add, register, merge, country */
    add(country: string, item?: Partial<GeoItem>): this;
    /** Adds or updates multiple countries in the geo list. @keywords addList, batch, countries */
    addList(list?: Record<string, Partial<GeoItem>>): this;
    /** Finds country data by code (deprecated: use getByCode()). @keywords find, lookup, deprecated */
    find(code?: string): GeoItemFull;
    /** Formats a geo item as a standard language-country string. @keywords toStandard, format, locale, stringify */
    toStandard(item?: GeoItem, language?: string, raw?: boolean): string;
}