// md5:055468b6162233620b2b0848396d3492 true
import type { NumberOrStringOrDate } from '@dxtmisha/functional';
type CalendarPropsToken = {
    disabled?: boolean;
    readonly?: boolean;
    range?: boolean;
    showOutsideDays?: boolean;
};
/** Base Calendar properties: value, view date, min/max bounds, disabled dates, and grid visibility. @keywords calendar props base value range */
export type CalendarPropsBasic = ModelProps<CalendarValue> & EnabledProps & TextCalendarPropsInclude & CalendarItemPropsInclude & CalendarWeekdaysPropsInclude & SkeletonPropsInclude & {
    /** Selected date or date range. @keywords value selected date range */
    value?: CalendarValue;
    /** Date determining the displayed month. @keywords viewDate month display */
    viewDate?: NumberOrStringOrDate;
    /** Minimum selectable date. @keywords min date bound */
    min?: NumberOrStringOrDate;
    /** Maximum selectable date. @keywords max date bound */
    max?: NumberOrStringOrDate;
    /** Explicitly disabled dates as a list or predicate. @keywords disabledDates predicate */
    disabledDates?: CalendarDisabledDates;
    /** Explicit current date override for deterministic SSR. @keywords today current date ssr */
    today?: NumberOrStringOrDate;
    /** Whether to highlight today's date. @keywords showToday highlight */
    showToday?: boolean;
    /** Whether to render the weekday header row. @keywords showWeekdays header */
    showWeekdays?: boolean;
    /** Whether to render the month day grid. @keywords showDays grid */
    showDays?: boolean;
    /** Whether to always render 6 week rows. @keywords fixedWeeks rows */
    fixedWeeks?: boolean;
    /** Whether days from adjacent months can be selected when visible. @keywords allowOutsideSelection adjacent month */
    allowOutsideSelection?: boolean;
    /** Controlled hovered date for synchronized multi-calendar range previews. @keywords hoveredDate hover range preview */
    hoveredDate?: CalendarDateString;
};
/** Incoming Calendar properties: base props merged with design tokens. @keywords calendar props */
export type CalendarProps = CalendarPropsBasic & CalendarPropsToken;
/** Default Calendar property values. @keywords calendar defaults */
export declare const defaultsCalendar: CalendarProps;