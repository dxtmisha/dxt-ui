// md5:fd6883291f76434ac9ba087a6ebc3147 true
/**
 * The Intl namespace object contains constructors and functionality common to internationalization — language-sensitive string comparison, number formatting, date and time formatting, and more.
 * @remarks
 * **Single instance per location:** `GeoIntl` always creates and caches only one object per standard location. Both `new GeoIntl(code)` and `GeoIntl.getInstance(code)` return the existing cached instance; the `errorCenter` constructor argument is applied only on first creation, and `setErrorCenter()` mutates the shared instance globally.
 * During SSR (no DOM runtime), `errorCenter` is `undefined` by default and formatting errors are silently ignored. In SSR, attach only a process-wide error center; a request-scoped center would be shared across requests.
 * @keywords GeoIntl, Intl, internationalization, i18n, locale, language, formatting, cache
 */
export declare class GeoIntl {
    /**
     * Creates or retrieves the cached GeoIntl instance for a location code.
     * @keywords constructor, create, instance, locale, location, errorCenter
     */
    constructor(code?: string, errorCenter?: ErrorCenterInstance);
    /**
     * Checks whether an instance of the class exists for the specified country code.
     * @keywords has instance, exists, cache, location, check
     */
    static isItem(code?: string): boolean;
    /**
     * Returns the cached class instance for the specified country code, creating it if needed.
     * @keywords get instance, cache, location, singleton
     */
    static getInstance(code?: string): GeoIntl;
    /**
     * Returns the standard location code for the given country code.
     * @keywords location, locale, standardize, normalize, resolve
     */
    static getLocation(code?: string): string;
    /**
     * Returns the first day of the week for the current locale.
     * @keywords first day, week start, locale, calendar
     */
    getFirstDay(): string;
    /**
     * Returns the standard location code of this instance.
     * @keywords location, locale, code, getter
     */
    getLocation(): string;
    /**
     * Sets the error center used to report formatting errors and returns `this`.
     * @remarks
     * In SSR, do not pass a request-scoped center such as `ErrorCenter.getItem()`; requests sharing the cached locale would report errors to it.
     * @keywords error center, error handling, logging, configure
     */
    setErrorCenter(errorCenter?: ErrorCenterInstance): this;
    /**
     * Sets the maximum number of cached location and instance entries; exceeding the limit clears the cache entirely.
     * @keywords cache limit, max items, cache size, clear cache, configure
     */
    static setMaxItems(max?: number): void;
    /**
     * Returns the localized display name for a language, region, script, or currency code.
     * @keywords display name, translation, language name, region name, Intl.DisplayNames
     */
    display(value?: string, typeOptions?: Intl.DisplayNamesOptions['type'] | Intl.DisplayNamesOptions): string;
    /**
     * Returns the display name of a language for the given code.
     * @keywords language name, display name, translation, locale
     */
    languageName(value?: string, style?: Intl.RelativeTimeFormatStyle): string;
    /**
     * Returns the display name of a region or country for the given code.
     * @keywords country name, region name, display name, translation, locale
     */
    countryName(value?: string, style?: Intl.RelativeTimeFormatStyle): string;
    /**
     * Joins items into a language-aware list such as "A, B, and C"; falls back to comma separation when `Intl.ListFormat` is unavailable.
     * @keywords list format, join, enumerate, Intl.ListFormat
     */
    list(values: readonly string[], options?: Intl.ListFormatOptions): string;
    /**
     * Formats a full name (last, first, optional surname) according to locale conventions, optionally shortened.
     * @keywords full name, person name, format, shorten, initials
     */
    fullName(last: string, first: string, surname?: string, short?: boolean): string;
    /**
     * Formats a numeric value as a localized number string.
     * @keywords number format, digits, decimal, grouping, Intl.NumberFormat
     */
    number(value: NumberOrString, options?: Intl.NumberFormatOptions): string;
    /**
     * Returns the localized formatting parts (prefix, integer, decimal separator, etc.) of a number.
     * @keywords number parts, formatToParts, segments, Intl.NumberFormat
     */
    numberToParts(value: NumberOrString, options?: Intl.NumberFormatOptions): Intl.NumberFormatPart[];
    /**
     * Returns the decimal point symbol for the current locale.
     * @keywords decimal separator, decimal point, symbol, locale
     */
    decimal(): string;
    /**
     * Formats a value as a localized currency string, optionally without the currency symbol.
     * @keywords currency, money, format, ISO 4217, numberOnly
     */
    currency(value: NumberOrString, currencyOptions?: string | Intl.NumberFormatOptions, numberOnly?: boolean): string;
    /**
     * Returns the currency symbol if available, otherwise the currency code.
     * @keywords currency symbol, currency code, display, money
     */
    currencySymbol(currency: string, currencyDisplay?: keyof Intl.NumberFormatOptionsCurrencyDisplayRegistry): string;
    /**
     * Returns the maximum number of fraction digits for a currency code (ISO 4217), defaulting to 2.
     * @keywords currency digits, fraction digits, ISO 4217, precision
     */
    currencyFractionDigits(currency: string): number;
    /**
     * Formats a value with a measurement unit; when style is 'unit', a unit property must be provided.
     * @keywords unit format, measurement, Intl.NumberFormat, unit
     */
    unit(value: NumberOrString, unitOptions?: string | Intl.NumberFormatOptions): string;
    /**
     * Formats a byte size value as a human-readable file size.
     * @keywords file size, bytes, kilobyte, megabyte, gigabyte, size format
     */
    sizeFile(value: NumberOrString, unitOptions?: 'byte' | 'kilobyte' | 'megabyte' | 'gigabyte' | 'terabyte' | 'petabyte' | Intl.NumberFormatOptions): string;
    /**
     * Formats a value as a percentage string.
     * @keywords percent, percentage, format, ratio
     */
    percent(value: NumberOrString, options?: Intl.NumberFormatOptions): string;
    /**
     * Formats a value as a percentage after dividing by 100.
     * @keywords percent, percentage, divide by 100, format, ratio
     */
    percentBy100(value: NumberOrString, options?: Intl.NumberFormatOptions): string;
    /**
     * Applies plural-sensitive formatting and locale plural rules to a number and word list.
     * @keywords plural, plural rules, pluralize, Intl.PluralRules, word forms
     */
    plural(value: NumberOrString, words: string, options?: Intl.PluralRulesOptions, optionsNumber?: Intl.NumberFormatOptions): string;
    /**
     * Formats a date value using a locale-aware date/time format type, month style, and 12/24-hour mode.
     * @keywords date format, time format, Intl.DateTimeFormat, locale date, GeoDate
     */
    date(value: NumberOrStringOrDate, type?: GeoDate, styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions, hour24?: boolean): string;
    /**
     * Returns the localized formatting parts of a formatted date/time value.
     * @keywords date parts, formatToParts, time parts, Intl.DateTimeFormat, segments
     */
    dateToParts(value: NumberOrStringOrDate, type?: GeoDate, styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions, hour24?: boolean): Intl.DateTimeFormatPart[];
    /**
     * Formats a value as language-sensitive relative time (e.g. "2 days ago").
     * @keywords relative time, time ago, Intl.RelativeTimeFormat, duration
     */
    relative(value: NumberOrStringOrDate, styleOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions, todayValue?: Date): string;
    /**
     * Formats relative time, falling back to standard date format when the value exceeds the specified day limit.
     * @keywords relative time, limit, fallback date, Intl.RelativeTimeFormat, threshold
     */
    relativeLimit(value: NumberOrStringOrDate, limit: number, todayValue?: Date, relativeOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions, dateOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions, type?: GeoDate, hour24?: boolean): string;
    /**
     * Formats an elapsed time value for an explicit relative time unit.
     * @keywords relative time, unit, elapsed, duration, Intl.RelativeTimeFormat
     */
    relativeByValue(value: NumberOrString, unit: Intl.RelativeTimeFormatUnit, styleOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions): string;
    /**
     * Returns the localized month name for a date or month number.
     * @keywords month name, month, calendar, format, locale
     */
    month(value?: NumberOrStringOrDate, style?: Intl.DateTimeFormatOptions['month']): string;
    /**
     * Returns a list of localized month names for months 1 through 12.
     * @keywords month list, months, array, calendar, locale
     */
    months(style?: Intl.DateTimeFormatOptions['month']): ItemValue<number | undefined>[];
    /**
     * Returns the localized weekday name for a date or day number.
     * @keywords weekday name, day of week, format, locale
     */
    weekday(value?: NumberOrStringOrDate, style?: Intl.DateTimeFormatOptions['weekday']): string;
    /**
     * Returns a list of localized weekday names indexed 0 through 6.
     * @keywords weekday list, days of week, array, locale
     */
    weekdays(style?: Intl.DateTimeFormatOptions['weekday']): ItemValue<number | undefined>[];
    /**
     * Formats the time portion of a date value for the current locale.
     * @keywords time format, clock, hour, minute, locale
     */
    time(value: NumberOrStringOrDate): string;
    /**
     * Returns the locale's hour cycle format, either 12-hour or 24-hour.
     * @keywords hour format, hour cycle, 12-hour, 24-hour, locale
     */
    hoursType(): GeoHours;
    /**
     * Sorts strings using locale-aware collation rules.
     * @keywords sort, compare, collator, locale sort, order
     */
    sort<T>(data: T[], compareFn?: (itemA: T, itemB: T) => [string, string]): T[];
}