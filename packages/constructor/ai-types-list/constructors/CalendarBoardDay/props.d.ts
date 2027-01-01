// md5:55ba8d5f75fcdcc22e7a5e4b91cff01b true
type CalendarBoardDayPropsToken = {
    bordered?: boolean;
    disabled?: boolean;
    readonly?: boolean;
};
/** Basic properties for the CalendarBoardDay single-day schedule. @keywords CalendarBoardDay props basic schedule */
export type CalendarBoardDayPropsBasic<CalendarEvent extends CalendarEventPropsBasic = CalendarEventPropsBasic, Scrollbar extends ScrollbarPropsBasic = ScrollbarPropsBasic> = CalendarBoardTimelinePropsBasic<CalendarEvent, Scrollbar>;
export type CalendarBoardDayProps = CalendarBoardDayPropsBasic & CalendarBoardDayPropsToken;
/** Default values for CalendarBoardDay properties. @keywords CalendarBoardDay defaults */
export declare const defaultsCalendarBoardDay: {
    bordered: boolean;
    days: number;
    startHour: number;
    endHour: number;
    showToday: boolean;
    showNowIndicator: boolean;
    highlightWeekends: boolean;
};