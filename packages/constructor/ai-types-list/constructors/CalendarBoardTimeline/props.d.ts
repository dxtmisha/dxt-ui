// md5:b19567f454af96e7831644aac1c86e21 true
import type { GeoFirstDay, NumberOrStringOrDate } from '@dxtmisha/functional';
type CalendarBoardTimelinePropsToken = {
    bordered?: boolean;
    disabled?: boolean;
    readonly?: boolean;
};
/** Base props for CalendarBoardTimeline supporting day (days=1) and week (days=7) layouts. @keywords CalendarBoardTimeline, timeline, calendar, schedule, events, day, week */
export type CalendarBoardTimelinePropsBasic<CalendarEvent extends CalendarEventPropsBasic = CalendarEventPropsBasic, Scrollbar extends ScrollbarPropsBasic = ScrollbarPropsBasic> = EnabledProps & CalendarEventPropsInclude<CalendarEvent> & ScrollbarPropsInclude<Scrollbar> & SkeletonPropsInclude & TextAllDayPropsInclude & {
    /** Anchor date for displayed day or week (YYYY-MM-DD) */
    viewDate?: NumberOrStringOrDate;
    /** Number of day columns (1 = Day view, 7 = Week view) */
    days?: number;
    /** Events/markers rendered in all-day strip and hourly grid */
    events?: readonly CalendarBoardEventInput[];
    /** BCP 47 locale identifier */
    locale?: string;
    /** Explicit first day of week override (used when days >= 7) */
    firstDayOfWeek?: GeoFirstDay;
    /** Explicit today override for deterministic SSR */
    today?: NumberOrStringOrDate;
    /** First visible hour (0..23) */
    startHour?: number;
    /** Exclusive end hour (1..24) */
    endHour?: number;
    /** Shows today accent highlight */
    showToday?: boolean;
    /** Shows live current-time indicator line on today's column */
    showNowIndicator?: boolean;
    /** Highlights Saturday and Sunday columns */
    highlightWeekends?: boolean;
};
export type CalendarBoardTimelineProps = CalendarBoardTimelinePropsBasic & CalendarBoardTimelinePropsToken;
/** Default values for CalendarBoardTimeline props. @keywords defaults, CalendarBoardTimeline, config */
export declare const defaultsCalendarBoardTimeline: {
    bordered: boolean;
    days: number;
    startHour: number;
    endHour: number;
    showToday: boolean;
    showNowIndicator: boolean;
    highlightWeekends: boolean;
};