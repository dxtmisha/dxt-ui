// md5:db6bb074c4273b94bc003e3f63ffa2d6 true
/** Manages and loads translation files with hierarchical locale fallback (location -> language -> global) and caching. @keywords translate, translation, locale, i18n, cache */
export declare class TranslateFile {
    /** Initializes translation file manager with files, location, and language resolvers. @keywords constructor, init, setup */
    constructor(data?: TranslateDataFile | null, location?: string | (() => string), language?: string | (() => string));
    /** Checks if translation files exist for the specified or current location and language. @keywords check, exists, has, file */
    isFile(location?: string, language?: string): boolean;
    /** Returns the current language code. @keywords language, locale, getter */
    getLanguage(): string;
    /** Asynchronously loads and returns translations for the specified or current location and language. @keywords load, fetch, translations, list, async */
    getList(location?: string, language?: string): Promise<TranslateDataFileList | undefined>;
    /** Returns the current location code. @keywords location, region, getter */
    getLocation(): string;
    /** Adds translation files and invalidates stale cache entries for updated keys. @keywords add, register, invalidate, cache */
    add(data?: TranslateDataFile | null): void;
    /** Clears cached translation data and active loading promises. @keywords reset, clear, cache */
    reset(): this;
}