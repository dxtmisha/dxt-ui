// md5:2e7cacb4f9b7f60d70924a3675b331df true
/**
 * ECMAScript Internationalization API wrapper for locale-sensitive formatting, display names, sorting, dates, numbers, currencies, units, and relative time.
 * @remarks Creates and caches a single instance per standard location; constructor `errorCenter` applies only on first creation, and `setErrorCenter()` mutates the shared instance globally. In SSR `errorCenter` defaults to `undefined` and formatting errors are ignored; attach only a process-wide error center, never a request-scoped one.
 * @keywords Intl i18n locale formatting currency date number relative plural sorting
 */
export declare class GeoIntl {
    /** Creates or returns the cached GeoIntl instance for a locale; `errorCenter` applies only on first creation. @keywords constructor GeoIntl locale errorCenter */
    constructor(code?: string, errorCenter?: ErrorCenterInstance);
    /** Checks whether a cached GeoIntl instance exists for the locale code. @keywords instance exists cache locale */
    static isItem(code?: string): boolean;
    /** Returns the cached or newly created GeoIntl instance for the locale code. @keywords instance get cache locale */
    static getInstance(code?: string): GeoIntl;
    /** Returns the standardized location code for the locale code. @keywords location code locale normalize */
    static getLocation(code?: string): string;
    /** Returns the locale first day of the week. @keywords first day week locale */
    getFirstDay(): string;
    /** Returns the instance's standardized location code. @keywords location code locale */
    getLocation(): string;
    /** Sets the error center for formatting errors and returns this. @warning In SSR, do not pass a request-scoped center such as `ErrorCenter.getItem()`; cached locales share it across requests. @keywords errorCenter set SSR errors */
    setErrorCenter(errorCenter?: ErrorCenterInstance): this;
    /** Sets the maximum cached location/instance entries; exceeding the limit clears the cache. @keywords cache limit maxItems */
    static setMaxItems(max?: number): void;
    /** Returns the translated display name for language, region, script, or currency. @keywords display name language region script currency */
    display(value?: string, typeOptions?: Intl.DisplayNamesOptions['type'] | Intl.DisplayNamesOptions): string;
    /** Returns the localized language display name. @keywords language name display locale */
    languageName(value?: string, style?: Intl.RelativeTimeFormatStyle): string;
    /** Returns the localized region/country display name. @keywords country region name display locale */
    countryName(value?: string, style?: Intl.RelativeTimeFormatStyle): string;
    /** Formats a full name from last, first, optional surname, with optional shortening. @keywords full name format shorten */
    fullName(last: string, first: string, surname?: string, short?: boolean): string;
    /** Formats a number, bigint, or string using locale-sensitive number formatting. @keywords number format locale */
    number(value: NumberOrString, options?: Intl.NumberFormatOptions): string;
    /** Returns localized number formatting parts. @keywords number parts format locale */
    numberToParts(value: NumberOrString, options?: Intl.NumberFormatOptions): Intl.NumberFormatPart[];
    /** Returns the locale decimal separator symbol. @keywords decimal separator symbol locale */
    decimal(): string;
    /** Formats a value as currency; optionally omits the currency symbol. @keywords currency format money symbol */
    currency(value: NumberOrString, currencyOptions?: string | Intl.NumberFormatOptions, numberOnly?: boolean): string;
    /** Returns the currency symbol if available, otherwise the currency code. @keywords currency symbol code */
    currencySymbol(currency: string, currencyDisplay?: keyof Intl.NumberFormatOptionsCurrencyDisplayRegistry): string;
    /** Returns ISO 4217 maximum fraction digits for the currency, defaulting to 2. @keywords currency fraction digits ISO 4217 */
    currencyFractionDigits(currency: string): number;
    /** Formats a value with locale-sensitive unit formatting. @keywords unit format locale */
    unit(value: NumberOrString, unitOptions?: string | Intl.NumberFormatOptions): string;
    /** Formats a file size using byte through petabyte units or Intl number options. @keywords file size bytes unit format */
    sizeFile(value: NumberOrString, unitOptions?: 'byte' | 'kilobyte' | 'megabyte' | 'gigabyte' | 'terabyte' | 'petabyte' | Intl.NumberFormatOptions): string;
    /** Formats a value as a percentage. @keywords percent percentage format */
    percent(value: NumberOrString, options?: Intl.NumberFormatOptions): string;
    /** Formats a value as a percentage unit. @keywords percent percentage unit format */
    percentBy100(value: NumberOrString, options?: Intl.NumberFormatOptions): string;
    /** Formats a value with plural-sensitive word selection; words use pipe-separated forms. @keywords plural word forms format */
    plural(value: NumberOrString, words: string, options?: Intl.PluralRulesOptions, optionsNumber?: Intl.NumberFormatOptions): string;
    /** Formats a date/time for the locale using type, style, and hour-cycle options. @keywords date time format locale */
    date(value: NumberOrStringOrDate, type?: GeoDate, styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions, hour24?: boolean): string;
    /** Returns localized date/time formatting parts. @keywords date time parts format locale */
    dateToParts(value: NumberOrStringOrDate, type?: GeoDate, styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions, hour24?: boolean): Intl.DateTimeFormatPart[];
    /** Formats relative time for the locale. @keywords relative time format locale */
    relative(value: NumberOrStringOrDate, styleOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions, todayValue?: Date): string;
    /** Formats relative time, falling back to standard date format when the value exceeds the limit in days. @keywords relative time limit date fallback */
    relativeLimit(value: NumberOrStringOrDate, limit: number, todayValue?: Date, relativeOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions, dateOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions, type?: GeoDate, hour24?: boolean): string;
    /** Formats elapsed/relative time from a value and unit. @keywords relative elapsed time unit */
    relativeByValue(value: NumberOrString, unit: Intl.RelativeTimeFormatUnit, styleOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions): string;
    /** Returns the localized month name for a date value. @keywords month name date locale */
    month(value?: NumberOrStringOrDate, style?: Intl.DateTimeFormatOptions['month']): string;
    /** Returns a list of 12 localized month names (1-12). @keywords months list names locale */
    months(style?: Intl.DateTimeFormatOptions['month']): ItemValue<number | undefined>[];
    /** Returns the localized weekday name for a date value. @keywords weekday day name locale */
    weekday(value?: NumberOrStringOrDate, style?: Intl.DateTimeFormatOptions['weekday']): string;
    /** Returns a list of 7 localized weekday names (0-6). @keywords weekdays list names locale */
    weekdays(style?: Intl.DateTimeFormatOptions['weekday']): ItemValue<number | undefined>[];
    /** Formats the time portion for the locale. @keywords time format locale */
    time(value: NumberOrStringOrDate): string;
    /** Returns the locale hour-cycle type ('12' or '24'). @keywords hours hour cycle format locale */
    hoursType(): GeoHours;
    /** Sorts an array using locale-aware string comparison from the compare function. @keywords sort locale compare array */
    sort<T>(data: T[], compareFn?: (itemA: T, itemB: T) => [
        string,
        string
    ]): T[];
}