// md5:8d447c4837fa090896a7a9e95c7c7824 true
import type { ConstrBind, GeoFirstDay } from '@dxtmisha/functional';
export type CalendarWeekdaysComponentInclude = {
    calendarWeekdays?: object;
};
/** Shared parent properties forwarded to CalendarWeekdays. @keywords calendar weekdays props include locale firstDayOfWeek weekdayFormat isSkeleton weekdaysAttrs */
export type CalendarWeekdaysPropsInclude<Weekdays extends CalendarWeekdaysProps = CalendarWeekdaysProps> = {
    locale?: string;
    firstDayOfWeek?: GeoFirstDay;
    weekdayFormat?: Intl.DateTimeFormatOptions['weekday'];
    isSkeleton?: boolean;
    weekdaysAttrs?: ConstrBind<Weekdays>;
};