// md5:e7c659524dda3e46e194131bc409541c true
/** Month descriptor rendered inside CalendarBoardYear @keywords month month-item year-view */
export type CalendarBoardYearMonthItem = {
    /** Stable YYYY-MM key @keywords key month */
    key: string;
    /** Canonical first-day-of-month ISO date @keywords viewDate date */
    viewDate: CalendarDateString;
    /** Full four-digit year @keywords year */
    year: number;
    /** One-based month index (1-12) @keywords month */
    month: number;
    /** Localized month name @keywords label name */
    label: string;
};
/** Payload emitted when a user clicks a month title in Year view @keywords month-click payload year-view */
export type CalendarBoardYearMonthClickPayload = {
    /** Target full year @keywords year */
    year: number;
    /** Target one-based month (1-12) @keywords month */
    month: number;
    /** Canonical first day of month (YYYY-MM-01) @keywords viewDate date */
    viewDate: CalendarDateString;
    /** Triggering mouse event @keywords nativeEvent event */
    nativeEvent: MouseEvent;
};
/** Component map for including CalendarBoardYear @keywords include component-map year-view */
export type CalendarBoardYearComponentInclude = {
    /** CalendarBoardYear component configuration */
    calendarBoardYear?: object;
};
/** Shared parent properties forwarded to an embedded CalendarBoardYear component @keywords props-include year-view @template CalendarBoardYear CalendarBoardYear props contract */
export type CalendarBoardYearPropsInclude<CalendarBoardYear extends CalendarBoardYearProps = CalendarBoardYearProps> = {
    /** Additional attributes forwarded to CalendarBoardYear @keywords yearAttrs attrs */
    yearAttrs?: ConstrBind<CalendarBoardYear>;
};