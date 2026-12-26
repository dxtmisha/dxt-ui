// md5:16cde8001763244a1bc47b24d621d3c9 true
/** Date helper class. @remarks Creating without a specific date (current time) in SSR may cause hydration mismatches due to server/client time or timezone differences. @keywords datetime, date, formatting, timezone, locale */
export declare class Datetime {
    /** Creates a Datetime instance from an optional date, output format type, and locale code. @keywords datetime, constructor, date, format, locale */
    constructor(date?: NumberOrStringOrDate, type?: GeoDate, code?: string);
    /** Returns the GeoIntl formatting helper. @keywords datetime, intl, formatting */
    getIntl(): GeoIntl;
    /** Returns the underlying Date object. @keywords datetime, date */
    getDate(): Date;
    /** Returns the output date format type. @keywords datetime, date, type */
    getType(): GeoDate;
    /** Returns the hour format type. @keywords datetime, hours, format */
    getHoursType(): GeoHours;
    /** Returns whether 24-hour time format is enabled. @keywords datetime, hours, 24-hour */
    getHour24(): boolean;
    /** Returns the country and language code. @keywords datetime, locale, code */
    getCode(): string;
    /** Returns the local timezone offset in minutes from UTC. @keywords datetime, timezone, offset, utc */
    getTimeZoneOffset(): number;
    /** Returns the timezone string for the given style. @keywords datetime, timezone, string */
    getTimeZone(style?: GeoTimeZoneStyle): string;
    /** Returns the first day of week code. @keywords datetime, week, first-day */
    getFirstDayCode(): GeoFirstDay;
    /** Returns the local year. @keywords datetime, year */
    getYear(): number;
    /** Returns the local month as a one-based value (1-12). @keywords datetime, month */
    getMonth(): number;
    /** Returns the local day of month (1-31). @keywords datetime, day, month */
    getDay(): number;
    /** Returns the local day of week (0-6). @keywords datetime, weekday, week */
    getWeekday(): number;
    /** Returns the local hour (0-23). @keywords datetime, hour */
    getHour(): number;
    /** Returns the local minute (0-59). @keywords datetime, minute */
    getMinute(): number;
    /** Returns the local second (0-59). @keywords datetime, second */
    getSecond(): number;
    /** Returns the number of days in the current month (28-31). @keywords datetime, month, max-day */
    getMaxDay(): number;
    /** Sets the date and returns this instance. @keywords datetime, set-date */
    setDate(value?: NumberOrStringOrDate): this;
    /** Sets the output date format type. @keywords datetime, set-type, format */
    setType(value: GeoDate): this;
    /** Enables or disables 24-hour time format. @keywords datetime, set-hours, 24-hour */
    setHour24(value: boolean): this;
    /** Sets the country and language code and notifies the watcher. @keywords datetime, set-locale, code, watcher */
    setCode(code?: string): this;
    /** Registers a callback invoked on date updates. @keywords datetime, watch, callback, update */
    setWatch(watch?: (date: Date, type: GeoDate, hour24: boolean) => void): this;
    /** Sets the year, clamping the day to the target month length to prevent overflow. @keywords datetime, set-year */
    setYear(value: number): this;
    /** Sets the month (1-12), clamping the day to the target month length to prevent overflow. @keywords datetime, set-month */
    setMonth(value: number): this;
    /** Sets the day of month. @keywords datetime, set-day */
    setDay(value: number): this;
    /** Sets the hours. @keywords datetime, set-hour */
    setHour(value: number): this;
    /** Sets the minutes. @keywords datetime, set-minute */
    setMinute(value: number): this;
    /** Sets the seconds. @keywords datetime, set-second */
    setSecond(value: number): this;
    /** Formats date and time using Intl with type and style options. @keywords datetime, locale, format, intl */
    locale(type?: GeoDate, styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions): string;
    /** Returns localized date and time formatting parts. @keywords datetime, locale, format, parts, intl */
    localeToParts(type?: GeoDate, styleOptions?: Intl.DateTimeFormatOptions['month'] | Intl.DateTimeFormatOptions): Intl.DateTimeFormatPart[];
    /** Returns the formatted year. @keywords datetime, locale, year */
    localeYear(style?: Intl.DateTimeFormatOptions['year']): string;
    /** Returns the formatted month. @keywords datetime, locale, month */
    localeMonth(style?: Intl.DateTimeFormatOptions['month']): string;
    /** Returns the formatted day. @keywords datetime, locale, day */
    localeDay(style?: Intl.DateTimeFormatOptions['day']): string;
    /** Returns the formatted hour. @keywords datetime, locale, hour */
    localeHour(style?: Intl.DateTimeFormatOptions['hour']): string;
    /** Returns the formatted minute. @keywords datetime, locale, minute */
    localeMinute(style?: Intl.DateTimeFormatOptions['minute']): string;
    /** Returns the formatted second. @keywords datetime, locale, second */
    localeSecond(style?: Intl.DateTimeFormatOptions['second']): string;
    /** Returns the standard date string, optionally including the timezone. @keywords datetime, standard, format, timezone */
    standard(timeZone?: boolean): string;
    /** Shifts the date by the given number of years. @keywords datetime, move, year */
    moveByYear(value: number): this;
    /** Shifts the date by the given number of months. @keywords datetime, move, month */
    moveByMonth(value: number): this;
    /** Shifts the date by the given number of days. @keywords datetime, move, day */
    moveByDay(value: number): this;
    /** Shifts the date by the given number of hours. @keywords datetime, move, hour */
    moveByHour(value: number): this;
    /** Shifts the date by the given number of minutes. @keywords datetime, move, minute */
    moveByMinute(value: number): this;
    /** Shifts the date by the given number of seconds. @keywords datetime, move, second */
    moveBySecond(value: number): this;
    /** Sets the month to January. @keywords datetime, month, first */
    moveMonthFirst(): this;
    /** Sets the month to December. @keywords datetime, month, last */
    moveMonthLast(): this;
    /** Moves to the first day of the next month. @keywords datetime, month, next */
    moveMonthNext(): this;
    /** Moves to the first day of the previous month. @keywords datetime, month, previous */
    moveMonthPrevious(): this;
    /** Moves to the first day of the week. @keywords datetime, weekday, first, week */
    moveWeekdayFirst(): this;
    /** Moves to the last day of the week. @keywords datetime, weekday, last, week */
    moveWeekdayLast(): this;
    /** Moves to the first day of the first week of the month. @keywords datetime, weekday, first, month, week */
    moveWeekdayFirstByMonth(): this;
    /** Moves to the last day of the last week of the month. @keywords datetime, weekday, last, month, week */
    moveWeekdayLastByMonth(): this;
    /** Moves to the next week. @keywords datetime, weekday, next, week */
    moveWeekdayNext(): this;
    /** Moves to the previous week. @keywords datetime, weekday, previous, week */
    moveWeekdayPrevious(): this;
    /** Moves to the first day of the month. @keywords datetime, day, first, month */
    moveDayFirst(): this;
    /** Moves to the last day of the month. @keywords datetime, day, last, month */
    moveDayLast(): this;
    /** Moves to the next day. @keywords datetime, day, next */
    moveDayNext(): this;
    /** Moves to the previous day. @keywords datetime, day, previous */
    moveDayPrevious(): this;
    /** Returns a cloned Date object. @keywords datetime, clone, date */
    clone(): Date;
    /** Returns a cloned Datetime instance. @keywords datetime, clone */
    cloneClass(): Datetime;
    /** Returns a cloned Datetime set to January. @keywords datetime, clone, month, first */
    cloneMonthFirst(): Datetime;
    /** Returns a cloned Datetime set to December. @keywords datetime, clone, month, last */
    cloneMonthLast(): Datetime;
    /** Returns a cloned Datetime moved one month ahead. @keywords datetime, clone, month, next */
    cloneMonthNext(): Datetime;
    /** Returns a cloned Datetime moved one month back. @keywords datetime, clone, month, previous */
    cloneMonthPrevious(): Datetime;
    /** Returns a cloned Datetime at the first day of the week. @keywords datetime, clone, weekday, first, week */
    cloneWeekdayFirst(): Datetime;
    /** Returns a cloned Datetime at the last day of the week. @keywords datetime, clone, weekday, last, week */
    cloneWeekdayLast(): Datetime;
    /** Returns a cloned Datetime at the first day of the first week in the month. @keywords datetime, clone, weekday, first, month, week */
    cloneWeekdayFirstByMonth(): Datetime;
    /** Returns a cloned Datetime at the last day of the last week in the month. @keywords datetime, clone, weekday, last, month, week */
    cloneWeekdayLastByMonth(): Datetime;
    /** Returns a cloned Datetime at the next week. @keywords datetime, clone, weekday, next, week */
    cloneWeekdayNext(): Datetime;
    /** Returns a cloned Datetime at the previous week. @keywords datetime, clone, weekday, previous, week */
    cloneWeekdayPrevious(): Datetime;
    /** Returns a cloned Datetime at the first day of the month. @keywords datetime, clone, day, first, month */
    cloneDayFirst(): Datetime;
    /** Returns a cloned Datetime at the last day of the month. @keywords datetime, clone, day, last, month */
    cloneDayLast(): Datetime;
    /** Returns a cloned Datetime moved one day ahead. @keywords datetime, clone, day, next */
    cloneDayNext(): Datetime;
    /** Returns a cloned Datetime moved one day back. @keywords datetime, clone, day, previous */
    cloneDayPrevious(): Datetime;
}