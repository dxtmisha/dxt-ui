// md5:36a8b0b83acc022772bdb808c1e91305 true
/** Design token properties for CalendarBoardWeek (bordered, disabled, readonly states) @keywords calendar board week tokens bordered disabled readonly */
type CalendarBoardWeekPropsToken = {
    bordered?: boolean;
    disabled?: boolean;
    readonly?: boolean;
};
/** Basic properties of the CalendarBoardWeek weekly schedule component, extending timeline props @keywords calendar board week props basic timeline schedule */
export type CalendarBoardWeekPropsBasic<CalendarEvent extends CalendarEventPropsBasic = CalendarEventPropsBasic, Scrollbar extends ScrollbarPropsBasic = ScrollbarPropsBasic> = CalendarBoardTimelinePropsBasic<CalendarEvent, Scrollbar>;
/** All incoming properties of CalendarBoardWeek (basic props plus design tokens) @keywords calendar board week props incoming */
export type CalendarBoardWeekProps = CalendarBoardWeekPropsBasic & CalendarBoardWeekPropsToken;
/** Default values for CalendarBoardWeek properties @keywords calendar board week defaults settings bordered days hours */
export declare const defaultsCalendarBoardWeek: {
    bordered: boolean;
    days: number;
    startHour: number;
    endHour: number;
    showToday: boolean;
    showNowIndicator: boolean;
    highlightWeekends: boolean;
};