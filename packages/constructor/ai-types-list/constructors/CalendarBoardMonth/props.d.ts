// md5:2b45af72e6f4bff3860881412bc422a1 true
import type { GeoFirstDay, NumberOrStringOrDate } from '@dxtmisha/functional';
type CalendarBoardMonthPropsToken = {
    bordered?: boolean;
    disabled?: boolean;
    readonly?: boolean;
};
/**
 * Base properties for the CalendarBoardMonth component. @keywords CalendarBoardMonth calendar props base
 */
export type CalendarBoardMonthPropsBasic<CalendarEvent extends CalendarEventPropsBasic = CalendarEventPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic, Window extends WindowPropsBasic = WindowPropsBasic> = EnabledProps & CalendarWeekdaysPropsInclude & CalendarEventPropsInclude<CalendarEvent> & WindowPropsInclude<Window> & SkeletonPropsInclude & TextMoreEventsPropsInclude & TextNoEventsPropsInclude & {
    /** Anchor date determining the displayed month (YYYY-MM-DD). @keywords viewDate month date */
    viewDate?: NumberOrStringOrDate;
    /** Events/markers rendered across the month grid. @keywords events markers list */
    events?: readonly CalendarBoardEventInput[];
    /** BCP 47 locale identifier. @keywords locale i18n */
    locale?: string;
    /** Explicit first-day-of-week override (0=Sun, 1=Mon, 5=Fri, 6=Sat). @keywords firstDayOfWeek week */
    firstDayOfWeek?: GeoFirstDay;
    /** Explicit today override for deterministic SSR. @keywords today SSR deterministic */
    today?: NumberOrStringOrDate;
    /** Minimum selectable date. @keywords min date */
    min?: NumberOrStringOrDate;
    /** Maximum selectable date. @keywords max date */
    max?: NumberOrStringOrDate;
    /** Highlights today's cell. @keywords showToday today highlight */
    showToday?: boolean;
    /** Renders days from adjacent months. @keywords showOutsideDays outside days */
    showOutsideDays?: boolean;
    /** Always renders 6 week rows for constant height. @keywords fixedWeeks rows height */
    fixedWeeks?: boolean;
    /** Max visible event lanes per week before collapsing to "+N more". @keywords maxVisibleEvents lanes */
    maxVisibleEvents?: number;
    /** Highlights Saturday and Sunday columns. @keywords highlightWeekends weekends */
    highlightWeekends?: boolean;
    /** Extra attributes forwarded to overflow "+N more" buttons. @keywords moreButtonAttrs button attrs */
    moreButtonAttrs?: Partial<Button>;
};
export type CalendarBoardMonthProps = CalendarBoardMonthPropsBasic & CalendarBoardMonthPropsToken;
/**
 * Default values for CalendarBoardMonth properties. @keywords defaults CalendarBoardMonth
 */
export declare const defaultsCalendarBoardMonth: {
    bordered: boolean;
    showToday: boolean;
    showOutsideDays: boolean;
    fixedWeeks: boolean;
    maxVisibleEvents: number;
    highlightWeekends: boolean;
    weekdayFormat: "short";
};