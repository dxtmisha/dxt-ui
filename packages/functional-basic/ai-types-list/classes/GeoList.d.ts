// md5:25f7fa28f423fe44608d95f774d8b0ad true
/** Global geographic countries and locales registry shared across SSR requests. @keywords geo, countries, locales, ssr, registry */
export declare class GeoList {
    /** Returns the cached list of geo items, initializing a deep copy on first access. @keywords get, list, countries, cache, ssr */
    static get(): GeoItem[];
    /** Finds a geo item by combined language-country code (e.g., 'en-US'). @keywords getByCodeFull, locale, code, language, country */
    static getByCodeFull(code?: string): GeoItem | undefined;
    /** Finds a geo item by primary or alternative country code. @keywords getByCountry, country, code, lookup */
    static getByCountry(country?: string): GeoItem | undefined;
    /** Finds a geo item by primary or alternative language code. @keywords getByLanguage, language, code, lookup */
    static getByLanguage(language?: string): GeoItem | undefined;
    /** Adds or merges partial geo item data for a country code. @keywords add, upsert, merge, country, geo */
    static add(country: string, item?: Partial<GeoItem>): GeoItem;
    /** Batch-adds or updates multiple countries from a code-to-item map. @keywords addList, batch, update, countries, geo */
    static addList(list?: Record<string, Partial<GeoItem>>): void;
    /** Clears the cached geo list, forcing a fresh deep copy on next access. @keywords reset, clear, cache, testing */
    static reset(): void;
}