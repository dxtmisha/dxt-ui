// md5:2a1818caaaf8d105270ea237f2fb3c65 true
/** Supported HTML tag names for CalendarEvent root element. @keywords calendar event tag html element */
export type CalendarEventTag = 'button' | 'div' | 'a';
/** Component map for including CalendarEvent. @keywords calendar event component include map */
export type CalendarEventComponentInclude = {
    /** CalendarEvent component configuration. */
    calendarEvent?: object;
};
/** Shared parent properties forwarded to embedded CalendarEvent items. @template CalendarEvent CalendarEvent props contract @keywords calendar event include parent props attrs */
export type CalendarEventPropsInclude<CalendarEvent extends CalendarEventProps = CalendarEventProps> = {
    /** Additional attributes forwarded to each CalendarEvent. */
    eventAttrs?: ConstrBind<CalendarEvent>;
};