// md5:928c72c8707f15a51d5b24d60e4cad26 true
import type { GeoFirstDay, NumberOrStringOrDate } from '@dxtmisha/functional';

type CalendarBoardPropsToken = {
    bordered?: boolean;
    disabled?: boolean;
    readonly?: boolean;
};

/** Full-page event calendar component props for views, navigation, events, locale, and timeline configuration. @keywords calendar board event full-page schedule view month week day year */
export type CalendarBoardPropsBasic<Button extends ButtonPropsBasic = ButtonPropsBasic, Views extends CalendarBoardViewsPropsBasic = CalendarBoardViewsPropsBasic, Day extends CalendarBoardDayPropsBasic = CalendarBoardDayPropsBasic, Week extends CalendarBoardWeekPropsBasic = CalendarBoardWeekPropsBasic, Month extends CalendarBoardMonthPropsBasic = CalendarBoardMonthPropsBasic, Year extends CalendarBoardYearPropsBasic = CalendarBoardYearPropsBasic> = EnabledProps & CalendarBoardDayPropsInclude<Day> & CalendarBoardMonthPropsInclude<Month> & CalendarBoardViewsPropsInclude<Views> & CalendarBoardWeekPropsInclude<Week> & CalendarBoardYearPropsInclude<Year> & SkeletonPropsInclude & TextAllDayPropsInclude & TextCalendarPropsInclude & TextDayPropsInclude & TextMonthPropsInclude & TextMoreEventsPropsInclude & TextNextPropsInclude & TextNoEventsPropsInclude & TextPreviousPropsInclude & TextTodayPropsInclude & TextWeekPropsInclude & TextYearPropsInclude & {
    /** Active view mode (v-model:view). */
    view?: CalendarBoardView;
    /** Available views in the toolbar switcher. */
    views?: readonly CalendarBoardView[];
    /** Show the Day view option. */
    showDay?: boolean;
    /** Show the Week view option. */
    showWeek?: boolean;
    /** Show the Month view option. */
    showMonth?: boolean;
    /** Show the Year view option. */
    showYear?: boolean;
    /** Active anchor date (v-model:viewDate, YYYY-MM-DD). */
    viewDate?: NumberOrStringOrDate;
    /** Events or markers displayed in the calendar. */
    events?: readonly CalendarBoardEventInput[];
    /** BCP 47 locale identifier. */
    locale?: string;
    /** Explicit first day of week override. */
    firstDayOfWeek?: GeoFirstDay;
    /** Explicit today override for deterministic SSR. */
    today?: NumberOrStringOrDate;
    /** Show today highlight and toolbar Today button. */
    showToday?: boolean;
    /** Show days from adjacent months in Month view. */
    showOutsideDays?: boolean;
    /** Always render 6 rows in Month view. */
    fixedWeeks?: boolean;
    /** Maximum visible event lanes per week in Month view before "+N more". */
    maxVisibleEvents?: number;
    /** First visible hour in Day/Week timeline (0..23). */
    startHour?: number;
    /** Exclusive end hour in Day/Week timeline (1..24). */
    endHour?: number;
    /** Show live current-time line in Day/Week timeline. */
    showNowIndicator?: boolean;
    /** Highlight Saturday and Sunday columns. */
    highlightWeekends?: boolean;
    /** Icon for previous period navigation button. */
    iconPrevious?: IconValue;
    /** Icon for jump-to-today navigation button. */
    iconToday?: IconValue;
    /** Icon for next period navigation button. */
    iconNext?: IconValue;
    /** Additional attributes for navigation buttons. */
    navigationButtonAttrs?: Partial<Button>;
};

export type CalendarBoardProps = CalendarBoardPropsBasic & CalendarBoardPropsToken;

/** Default prop values for CalendarBoard. @keywords calendar board defaults props */
export declare const defaultsCalendarBoard: {
    bordered: boolean;
    view: CalendarBoardView;
    views: readonly CalendarBoardView[];
    showDay: boolean;
    showWeek: boolean;
    showMonth: boolean;
    showYear: boolean;
    showToday: boolean;
    showOutsideDays: boolean;
    fixedWeeks: boolean;
    maxVisibleEvents: number;
    startHour: number;
    endHour: number;
    showNowIndicator: boolean;
    highlightWeekends: boolean;
};