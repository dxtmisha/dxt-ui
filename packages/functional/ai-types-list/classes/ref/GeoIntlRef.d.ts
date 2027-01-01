// md5:1e0c1b022f4ba646200ca42b77b2d8f1 true
import { type ComputedRef } from 'vue';
import { type GeoDate, type ItemValue, type NumberOrString, type NumberOrStringOrDate } from '@dxtmisha/functional-basic';
/** Reactive GeoIntl facade for numbers, money, dates, names and locale-aware sorting; methods return computed refs tracking refs and locale fallback, use GeoIntl for nonreactive calls. @keywords GeoIntlRef reactive intl number money date locale sort computed */
export declare class GeoIntlRef {
/** Creates a reactive facade with optional locale, country or language code. @keywords constructor locale code */
constructor(code?: RefOrNormal<string | undefined>);
/** Returns localized display name for an Intl type. @keywords display name language region Intl */
display(value?: RefOrNormal<string | undefined>, typeOptions?: Intl.DisplayNamesOptions['type'] | Intl.DisplayNamesOptions): ComputedRef<string>;
/** Returns localized language name. @keywords language name display Intl */
languageName(value?: RefOrNormal<string | undefined>, style?: Intl.RelativeTimeFormatStyle): ComputedRef<string>;
/** Returns localized region name. @keywords country region name display Intl */
countryName(value?: RefOrNormal<string | undefined>, style?: Intl.RelativeTimeFormatStyle): ComputedRef<string>;
/** Formats a numeric value or numeric string using locale rules. @keywords number format locale numeric */
number(value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions): ComputedRef<string>;
/** Returns locale decimal separator. @keywords decimal separator locale number */
decimal(): ComputedRef<string>;
/** Formats money with currency code or reactive options; numberOnly omits currency representation. @keywords currency money format numberOnly */
currency(value: RefOrNormal<NumberOrString>, currencyOptions?: RefOrNormal<string | Intl.NumberFormatOptions | undefined>, numberOnly?: boolean): ComputedRef<string>;
/** Returns requested currency representation, falling back to currency code. @keywords currency symbol display code */
currencySymbol(currency: RefOrNormal<string>, currencyDisplay?: keyof Intl.NumberFormatOptionsCurrencyDisplayRegistry): ComputedRef<string>;
/** Formats numeric value with an Intl unit without regional conversion. @keywords unit format measure */
unit(value: RefOrNormal<NumberOrString>, unitOptions?: string | Intl.NumberFormatOptions): ComputedRef<string>;
/** Formats file size from supplied unit; string units promote above 1024 and options objects pass to unit formatting. @keywords file size byte kilobyte megabyte gigabyte terabyte petabyte */
sizeFile(value: RefOrNormal<NumberOrString>, unitOptions?: 'byte' | 'kilobyte' | 'megabyte' | 'gigabyte' | 'terabyte' | 'petabyte' | Intl.NumberFormatOptions): ComputedRef<string>;
/** Formats ratio as percentage, where 0.25 becomes 25%. @keywords percent percentage ratio format */
percent(value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions): ComputedRef<string>;
/** Divides by 100 before percentage formatting, where 25 becomes 25%. @keywords percent percentage ratio divide100 */
percentBy100(value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions): ComputedRef<string>;
/** Joins items into a locale-aware list. @keywords list join locale format */
list(values: RefOrNormal<readonly string[]>, options?: Intl.ListFormatOptions): ComputedRef<string>;
/** Selects plural word form and formats count using pipe-separated variants. @keywords plural word form count */
plural(value: RefOrNormal<NumberOrString>, words: string, options?: Intl.PluralRulesOptions, optionsNumber?: Intl.NumberFormatOptions): ComputedRef<string>;
/** Formats date with Geo format type, date options and optional 24-hour clock override. @keywords date format GeoDate hour24 */
date(value: RefOrNormal<NumberOrStringOrDate>, type?: GeoDate, styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions, hour24?: boolean): ComputedRef<string>;
/** Formats date relative to reference date using GeoIntl unit selection. @keywords relative date time ago */
relative(value: RefOrNormal<NumberOrStringOrDate>, styleOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions, todayValue?: Date): ComputedRef<string>;
/** Uses relative formatting within inclusive ±limit days, otherwise delegates to date formatting. @keywords relative limit date range */
relativeLimit(value: RefOrNormal<NumberOrStringOrDate>, limit: number, todayValue?: Date, relativeOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions, dateOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions, type?: GeoDate, hour24?: boolean): ComputedRef<string>;
/** Formats explicit signed interval using supplied relative-time unit. @keywords relative value unit interval */
relativeByValue(value: RefOrNormal<NumberOrString>, unit: Intl.RelativeTimeFormatUnit, styleOptions?: Intl.RelativeTimeFormatStyle | Intl.RelativeTimeFormatOptions): ComputedRef<string>;
/** Returns month name for supplied date. @keywords month name date */
month(value?: RefOrNormal<NumberOrStringOrDate | undefined>, style?: Intl.DateTimeFormatOptions['month']): ComputedRef<string>;
/** Returns placeholder plus 12 month entries numbered 1–12. @keywords months list date */
months(style?: Intl.DateTimeFormatOptions['month']): ComputedRef<ItemValue<number | undefined>[]>;
/** Returns weekday name for supplied date. @keywords weekday name date */
weekday(value?: RefOrNormal<NumberOrStringOrDate | undefined>, style?: Intl.DateTimeFormatOptions['weekday']): ComputedRef<string>;
/** Returns placeholder plus seven weekday entries in locale order. @keywords weekdays list locale */
weekdays(style?: Intl.DateTimeFormatOptions['weekday']): ComputedRef<ItemValue<number | undefined>[]>;
/** Formats supplied date as local time. @keywords time date local format */
time(value: RefOrNormal<NumberOrStringOrDate>): ComputedRef<string>;
/** Returns sorted copy using locale collation without mutating input; compareFn maps objects to two strings. @keywords sort locale collation compare */
sort<T>(data: RefOrNormal<T[]>, compareFn?: (a: T, b: T) => [string, string]): ComputedRef<T[]>;
}