// md5:5dab2ea5f19c836de8fc44d1eccefe15 true
import type { ConstrBind } from '@dxtmiga/functional';
/** Active view mode within CalendarSelect. @keywords view mode calendar select days months years */
export type CalendarSelectViewMode = 'days' | 'months' | 'years';
/** Month or year option in the period selection grid. @keywords period item month year option grid */
export type CalendarSelectPeriodItem = {
    /** Numeric year or 1-based month value. */
    value: number;
    /** Visible localized label. */
    label: string;
    /** Full accessible label for assistive technologies. */
    ariaLabel: string;
    /** Whether the option matches the currently viewed month or year. */
    selected: boolean;
    /** Whether the option matches the current real-world month or year. */
    current: boolean;
    /** Whether the option falls outside min/max bounds. */
    disabled: boolean;
};
/** Payload emitted when view date or mode changes. @keywords view change event payload */
export type CalendarSelectViewEvent = {
    /** Active view date in YYYY-MM-DD format. */
    viewDate: CalendarDateString;
    /** Active view mode. */
    viewMode: CalendarSelectViewMode;
    /** Active four-digit year. */
    year: number;
    /** Active 1-based month (1-12). */
    month: number;
};
/** Component map for including CalendarSelect. @keywords component include map config */
export type CalendarSelectComponentInclude = {
    /** CalendarSelect component configuration. */
    calendarSelect?: object;
};
/** Events forwarded by CalendarSelectInclude. @keywords emits events include select input change viewChange */
export type CalendarSelectEmitsInclude = {
    /** Emitted when a date is selected. */
    select: [event: CalendarDayEvent, value: CalendarValue];
    /** Emitted when the value changes. */
    input: [event: CalendarDayEvent, value: CalendarValue];
    /** Emitted when the value is committed. */
    change: [event: CalendarDayEvent, value: CalendarValue];
    /** Emitted when the viewed date or mode changes. */
    viewChange: [event: CalendarSelectViewEvent];
};
/** Exposed API returned by CalendarSelectInclude. @keywords expose api include element instance */
export interface CalendarSelectExposeInclude extends CalendarSelectExpose {
    /** Returns the underlying CalendarSelect component instance. */
    getCalendarSelectElement(): ConstrBind<CalendarSelectExpose> | undefined;
}
/** Shared parent properties forwarded to an embedded CalendarSelect component. @keywords props include shared parent attrs */
export type CalendarSelectPropsInclude<CalendarSelect extends CalendarSelectProps = CalendarSelectProps> = {
    /** Additional attributes forwarded to CalendarSelect. */
    calendarSelectAttrs?: ConstrBind<CalendarSelect>;
};