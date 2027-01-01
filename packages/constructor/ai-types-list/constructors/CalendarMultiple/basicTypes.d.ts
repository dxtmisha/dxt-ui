// md5:def49d4bfcd58cb4047e06de30b22cea true
export type CalendarMultipleResolvedLayout = 'desktop' | 'mobile';
/** Descriptor for a visible month panel inside CalendarMultiple. @keywords calendar month panel descriptor */
export type CalendarMultipleMonthItem = {
    /** Stable key in YYYY-MM format. */
    key: string;
    /** Canonical view date (YYYY-MM-01). */
    viewDate: CalendarDateString;
    /** Full four-digit year. */
    year: number;
    /** One-based month number (1-12). */
    month: number;
    /** Localized month and year label. */
    label: string;
    /** Relative integer page index for MotionScroll markers. */
    pageIndex: number;
};
/** Component map for including CalendarMultiple. @keywords calendar component include map */
export type CalendarMultipleComponentInclude = {
    /** CalendarMultiple component configuration. */
    calendarMultiple?: object;
};
/** Events forwarded by CalendarMultipleInclude. @keywords calendar events emits include */
export type CalendarMultipleEmitsInclude = {
    /** Emitted when a date is selected. */
    select: [event: CalendarDayEvent, value: CalendarValue];
    /** Emitted when the value changes. */
    input: [event: CalendarDayEvent, value: CalendarValue];
    /** Emitted when the value is committed. */
    change: [event: CalendarDayEvent, value: CalendarValue];
    /** Emitted when the resolved layout changes. */
    layoutChange: [layout: CalendarMultipleResolvedLayout];
};
/** Exposed API returned by CalendarMultipleInclude. @keywords calendar expose include api */
export interface CalendarMultipleExposeInclude extends CalendarMultipleExpose {
    /** Returns the underlying CalendarMultiple component instance. */
    getCalendarMultipleElement(): ConstrBind<CalendarMultipleExpose> | undefined;
}
/** Shared parent properties forwarded to an embedded CalendarMultiple component. @keywords calendar props include parent properties */
export type CalendarMultiplePropsInclude<CalendarMultiple extends CalendarMultipleProps = CalendarMultipleProps> = {
    /** Additional attributes forwarded to CalendarMultiple. */
    calendarMultipleAttrs?: ConstrBind<CalendarMultiple>;
};