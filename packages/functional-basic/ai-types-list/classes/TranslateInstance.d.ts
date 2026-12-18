// md5:b52acead8585e7144eca44f466ff58ea true
/** Manages fetching, caching, and resolving translated text while retaining original request language and location for queued writes. @keywords translate, localization, i18n, cache */
export declare class TranslateInstance {
    /** Initializes a translation instance with optional API URL, property name, and translation files. @keywords init, constructor, setup */
    constructor(url?: string, propsName?: string, files?: TranslateFile);
    /** Asynchronously gets translated text by code with optional placeholder replacements. @keywords translate, get, async, interpolation */
    get(name: string, replacement?: string[] | Record<string, string | number>): Promise<string>;
    /** Asynchronously gets a map of translations for an array of text codes. @keywords translate, list, batch, async */
    getList<T extends TranslateCode[]>(names: T): Promise<TranslateList<T>>;
    /** Synchronously gets a map of translations for an array of text codes, optionally returning a space for missing entries. @keywords translate, list, sync */
    getListSync<T extends TranslateCode[]>(names: T, first?: boolean): TranslateList<T>;
    /** Synchronously gets translated text by code with optional missing-text space fallback and replacements. @keywords translate, get, sync, interpolation */
    getSync(name: string, first?: boolean, replacement?: string[] | Record<string, string | number>): string;
    /** Sets the property name used to fetch translations. @keywords config, property, setter */
    setPropsName(name: string): this;
    /** Enables or disables reading translations from the API. @keywords config, api, mode, setter */
    setReadApi(value: boolean): this;
    /** Sets the script URL used to fetch translations. @keywords config, url, endpoint, setter */
    setUrl(url: string): this;
    /** Fetches and adds translations for the specified code or list of codes. @keywords add, fetch, load, async */
    add(names: string | string[]): Promise<void>;
    /** Adds key-value translation data via API query or directly depending on the runtime environment. @keywords add, data, environment, async */
    addNormalOrSync(data: Record<string, string>): Promise<void>;
    /** Synchronously adds key-value translation texts. @keywords add, sync, cache */
    addSync(data: Record<string, string>): void;
    /** Synchronously adds translations from a translation data file. @keywords add, file, sync */
    addSyncByFile(data: TranslateDataFile): void;
    /** Synchronously adds translation texts grouped by location. @keywords add, location, locale, sync */
    addSyncByLocation(data: Record<string, Record<string, string>>): void;
}