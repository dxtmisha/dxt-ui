// md5:5960cc914adbbc31ba1e5680077e4b0e true
import type { ConstrBind, GeoFirstDay, NumberOrStringOrDate } from '@dxtmisha/functional';
/** Date range tuple with a start date and optional end date. @keywords calendar date range tuple */
export type CalendarDateRange = [
    CalendarDateString
] | [
    CalendarDateString,
    CalendarDateString
];
/** Calendar selection value: single date, date array, or undefined. @keywords calendar value selection range */
export type CalendarValue = CalendarDateString | CalendarDateString[] | undefined;
/** Disabled dates as an explicit list or a predicate function. @keywords calendar disabled dates predicate */
export type CalendarDisabledDates = readonly CalendarDateString[] | ((date: CalendarDateString) => boolean);
/** Sorted inclusive date range pair. @keywords calendar normalized range pair */
export type CalendarNormalizedRange = readonly [
    CalendarDateString,
    CalendarDateString
];
/** Payload emitted on day selection and hover events. @keywords calendar day event select hover */
export type CalendarDayEvent = {
    /** Day view data when available. */
    item?: CalendarDayView;
    /** Canonical ISO date of the event. */
    date?: CalendarDateString;
    /** Updated selection value for selection events. */
    value?: CalendarValue;
};
/** Payload emitted when keyboard navigation requests another month. @keywords calendar navigate event month keyboard */
export type CalendarNavigateEvent = {
    /** Target canonical ISO date (YYYY-MM-DD). */
    date: CalendarDateString;
    /** Target month (YYYY-MM). */
    month: string;
};
/** Calendar component inclusion contract. @keywords calendar include component */
export type CalendarComponentInclude = {
    /** Calendar component configuration. */
    calendar?: object;
};
/** Shared parent props forwarded to an embedded Calendar component; generic `Calendar` defines the forwarded props contract. @keywords calendar include props forwarded */
export type CalendarPropsInclude<Calendar extends CalendarProps = CalendarProps> = {
    /** Minimum selectable date. */
    min?: NumberOrStringOrDate;
    /** Maximum selectable date. */
    max?: NumberOrStringOrDate;
    /** BCP 47 locale identifier. */
    locale?: string;
    /** Enables range selection mode. */
    range?: boolean;
    /** Disables calendar interaction. */
    disabled?: boolean;
    /** Blocks selection changes while keeping focus navigation. */
    readonly?: boolean;
    /** Extra attributes forwarded directly to the Calendar component. */
    calendarAttrs?: ConstrBind<Calendar>;
};
export type { GeoFirstDay };