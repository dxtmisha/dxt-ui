// md5:e7afeb8ac85c38f9d225b2ab2e648c02 true
import type { GeoFirstDay } from '@dxtmisha/functional';

type CalendarWeekdaysPropsToken = {};

/** CalendarWeekdays component properties. @keywords calendar weekdays props locale firstDayOfWeek weekdayFormat weekdays */
export type CalendarWeekdaysPropsBasic = SkeletonPropsInclude & {
    /** BCP 47 locale identifier. @keywords locale language */
    locale?: string;
    /** Explicit first day of week override (0 = Sunday, 1 = Monday, 5 = Friday, 6 = Saturday). @keywords firstDayOfWeek week start */
    firstDayOfWeek?: GeoFirstDay;
    /** Intl weekday display style. @keywords weekdayFormat Intl display style */
    weekdayFormat?: Intl.DateTimeFormatOptions['weekday'];
    /** Explicit weekday list override. @keywords weekdays list override */
    weekdays?: readonly CalendarWeekdayItem[];
};

/** Incoming component properties. @keywords calendar weekdays props */
export type CalendarWeekdaysProps = CalendarWeekdaysPropsBasic & CalendarWeekdaysPropsToken;

/** Default values for CalendarWeekdays properties. @keywords calendar weekdays defaults */
export declare const defaultsCalendarWeekdays: CalendarWeekdaysProps;