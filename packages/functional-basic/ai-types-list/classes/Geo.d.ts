// md5:f1962e5c3af22c32ffb3036194a577f9 true
/**
 * Static utility for geographical data: locale, country, time zone, seasons and hemisphere.
 * @keywords geo, geography, locale, country, language, timezone, region, hemisphere, season
 */
export declare class Geo {
    /** Prevents instantiation of this static utility class. @keywords geo constructor */
    protected constructor();
    /** Returns geo data for the current country and language. @keywords geo current get */
    static get(): GeoItemFull;
    /** Sets the current geo location, optionally persisting it. @keywords geo set location code save */
    static set(code?: string, save?: boolean): void;
    /** Checks whether the current country lies in the Southern Hemisphere. @keywords geo southern hemisphere check */
    static isSouthernHemisphere(): boolean;
    /** Returns geo data by country or language code. @keywords geo lookup code country language */
    static getByCode(code?: string): GeoItemFull;
    /** Returns geo data matching an exact full locale (e.g. 'en-US'). @keywords geo locale full exact match */
    static getByCodeFull(code?: string): GeoItem | undefined;
    /** Returns geo data for a country code. @keywords geo country lookup */
    static getByCountry(country?: string): GeoItem | undefined;
    /** Returns geo data for a language code. @keywords geo language lookup */
    static getByLanguage(language?: string): GeoItem | undefined;
    /** Returns the climatic belt of the current country. @keywords geo climate belt */
    static getClimate(): GeoClimate;
    /** Returns the 2-letter code of the current country. @keywords geo country code */
    static getCountry(): string;
    /** Returns the first day of week code for the current locale. @keywords geo first day week locale */
    static getFirstDay(): string;
    /** Returns the Earth hemisphere ('north' or 'south') of the current country. @keywords geo hemisphere north south */
    static getHemisphere(): GeoHemisphere;
    /** Returns fully processed geo data for the current language. @keywords geo item current data */
    static getItem(): GeoItemFull;
    /** Returns the 2-letter code of the current language. @keywords geo language code */
    static getLanguage(): string;
    /** Returns the full list of available countries and regions. @keywords geo list countries regions */
    static getList(): GeoItem[];
    /** Returns the current location string. @keywords geo location string */
    static getLocation(): string;
    /** Returns the country code extracted from the location string. @keywords geo location country code */
    static getLocationCountry(): string;
    /** Returns the language code extracted from the location string. @keywords geo location language code */
    static getLocationLanguage(): string;
    /** Returns a request-isolated GeoInstance. @keywords geo instance object request isolated */
    static getObject(): GeoInstance;
    /** Returns the world region of the current country. @keywords geo region world area */
    static getRegion(): GeoRegion;
    /** Returns the meteorological season for a date, accounting for hemisphere inversion. @keywords geo season meteorological date hemisphere */
    static getSeason(date?: Date): GeoSeason;
    /** Returns the standard combined locale string (e.g. 'en-US'). @keywords geo standard locale string */
    static getStandard(): string;
    /** Returns the time zone offset in minutes for the current context. @keywords geo timezone offset minutes */
    static getTimezone(): number;
    /** Returns the time of day ('morning', 'day', 'evening', 'night') for a date. @keywords geo time of day morning evening night */
    static getTimeOfDay(date?: Date): GeoTimeOfDay;
    /** Returns the formatted time zone string (e.g. '+03:00'). @keywords geo timezone format string */
    static getTimezoneFormat(configuredOnly?: boolean): string;
    /** Sets a custom time zone offset in minutes for the current context. @keywords geo timezone set offset */
    static setTimezone(timezone: number): void;
    /** Sets the default country code value, optionally via a factory function. @keywords geo default country code */
    static setValueDefault(code?: string | (() => string | undefined)): void;
    /** Adds or updates country geo data, merging with an existing entry when present. @keywords geo add country update merge */
    static add(country: string, item?: Partial<GeoItem>): GeoInstance;
    /** Adds or updates multiple countries in the geo list. @keywords geo add list batch countries */
    static addList(list?: Record<string, Partial<GeoItem>>): GeoInstance;
    /** Finds or resolves geo data for a code. @keywords geo find resolve code */
    static find(code?: string): GeoItemFull;
    /** Builds the standard concatenated string for a geo item (e.g. 'en-US'). @keywords geo standard string format language override */
    static toStandard(item?: GeoItem, language?: string, raw?: boolean): string;
}