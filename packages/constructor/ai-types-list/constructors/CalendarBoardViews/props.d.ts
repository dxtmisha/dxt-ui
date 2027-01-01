// md5:22db34984b4d7ce5ab33de11f5271841 true
type CalendarBoardViewsPropsToken = {
    disabled?: boolean;
    readonly?: boolean;
};
/** Basic properties of the CalendarBoardViews view-switcher constructor. @keywords CalendarBoardViews view switcher props basic */
export type CalendarBoardViewsPropsBasic<SegmentControl extends SegmentControlPropsBasic = SegmentControlPropsBasic> = ModelProps<CalendarBoardView> & EnabledProps & SegmentControlPropsInclude<SegmentControl> & TextCalendarPropsInclude & TextDayPropsInclude & TextWeekPropsInclude & TextMonthPropsInclude & TextYearPropsInclude & {
    /** Initial or controlled selected view mode. @keywords value view mode */
    value?: CalendarBoardView;
    /** Explicit ordered list of enabled views. @keywords views list */
    views?: readonly CalendarBoardView[];
    /** Whether to show the Day view option. @keywords showDay day */
    showDay?: boolean;
    /** Whether to show the Week view option. @keywords showWeek week */
    showWeek?: boolean;
    /** Whether to show the Month view option. @keywords showMonth month */
    showMonth?: boolean;
    /** Whether to show the Year view option. @keywords showYear year */
    showYear?: boolean;
    /** Hides the switcher when one or fewer views are visible. @keywords hideSingle single */
    hideSingle?: boolean;
};
/** Incoming properties for CalendarBoardViews. @keywords CalendarBoardViews props */
export type CalendarBoardViewsProps = CalendarBoardViewsPropsBasic & CalendarBoardViewsPropsToken;
/** Default property values for CalendarBoardViews. @keywords CalendarBoardViews defaults */
export declare const defaultsCalendarBoardViews: {
    views: readonly CalendarBoardView[];
    showDay: boolean;
    showWeek: boolean;
    showMonth: boolean;
    showYear: boolean;
    hideSingle: boolean;
};