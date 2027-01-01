// md5:d300086ec051528e62fc804ee5779591 true
import type { NumberOrString, NumberOrStringOrDate } from '@dxtmisha/functional';
export type CalendarDateString = string;
/** Parsed date with optional time-of-day parts. @keywords calendar date parse time minutes */
export type CalendarDateTimeParts = {
    /** Canonical ISO date string (YYYY-MM-DD). @keywords date iso */
    date: CalendarDateString;
    /** Minutes since local midnight (0..1439). @keywords minutes time */
    minutes?: number;
    /** Whether the input carried an explicit time component. @keywords hasTime time flag */
    hasTime: boolean;
};
export type CalendarBoardView = 'day' | 'week' | 'month' | 'year';
/** Public event input accepted by CalendarBoard views. @keywords calendar event input item */
export type CalendarBoardEventInput = {
    /** Unique stable event identifier. @keywords id event */
    id: NumberOrString;
    /** Visible event title. @keywords title event */
    title: string;
    /** Optional secondary description. @keywords description event */
    description?: string;
    /** Event start date or datetime (YYYY-MM-DD, YYYY-MM-DDTHH:mm, or Date). @keywords start event date */
    start: NumberOrStringOrDate;
    /** Optional inclusive end date or datetime. @keywords end event date */
    end?: NumberOrStringOrDate;
    /** Forces all-day banner presentation even when times are present. @keywords allDay event */
    allDay?: boolean;
    /** Optional leading icon. @keywords icon event */
    icon?: IconValue;
    /** Optional design-system palette name (e.g. 'red', 'purple', 'emerald'). @keywords palette color event */
    palette?: string;
    /** Disables interaction on this event. @keywords disabled event */
    disabled?: boolean;
    /** Arbitrary consumer metadata attached to the event. @keywords data metadata event */
    data?: unknown;
};
/** Normalized canonical event descriptor used by all CalendarBoard layouts. @keywords calendar event normalized descriptor */
export type CalendarBoardEventNormalized = {
    /** Unique stable event identifier. @keywords id event */
    id: NumberOrString;
    /** Visible event title. @keywords title event */
    title: string;
    /** Optional secondary description. @keywords description event */
    description?: string;
    /** Canonical inclusive start date (YYYY-MM-DD). @keywords startDate date */
    startDate: CalendarDateString;
    /** Canonical inclusive end date (YYYY-MM-DD). @keywords endDate date */
    endDate: CalendarDateString;
    /** Start time in minutes since midnight for timed events. @keywords startMinutes time */
    startMinutes: number;
    /** End time in minutes since midnight for timed events. @keywords endMinutes time */
    endMinutes: number;
    /** Whether the event spans whole day(s) rather than a time slot. @keywords allDay event */
    allDay: boolean;
    /** Whether the event spans more than one calendar day. @keywords multiDay event */
    multiDay: boolean;
    /** Optional leading icon. @keywords icon event */
    icon?: IconValue;
    /** Optional palette name. @keywords palette color */
    palette?: string;
    /** Whether interaction is disabled. @keywords disabled event */
    disabled: boolean;
    /** Original consumer event object. @keywords original event source */
    original: CalendarBoardEventInput;
};
/** Positioned horizontal segment of a multi-day event in a week row or all-day strip. @keywords calendar event lane segment multiDay */
export type CalendarBoardLaneSegment = {
    /** Normalized event descriptor. @keywords event normalized */
    event: CalendarBoardEventNormalized;
    /** Zero-based starting column index within the row. @keywords startColumn column */
    startColumn: number;
    /** Number of consecutive columns spanned. @keywords columnSpan span */
    columnSpan: number;
    /** Zero-based vertical stacking track index. @keywords lane stack */
    lane: number;
    /** True when the event starts before this row. @keywords continuedStart */
    continuedStart: boolean;
    /** True when the event continues beyond this row. @keywords continuedEnd */
    continuedEnd: boolean;
};
/** Positioned vertical block of a timed event within a single day column. @keywords calendar event timed segment */
export type CalendarBoardTimedSegment = {
    /** Normalized event descriptor. @keywords event normalized */
    event: CalendarBoardEventNormalized;
    /** Clamped start minute within the day (0..1440). @keywords startMinutes time */
    startMinutes: number;
    /** Clamped end minute within the day (0..1440). @keywords endMinutes time */
    endMinutes: number;
    /** Zero-based horizontal sub-column inside an overlapping cluster. @keywords columnIndex overlap */
    columnIndex: number;
    /** Total concurrent sub-columns in the overlapping cluster. @keywords columnCount overlap */
    columnCount: number;
    /** True when the event started on an earlier day. @keywords continuedStart */
    continuedStart: boolean;
    /** True when the event continues into a later day. @keywords continuedEnd */
    continuedEnd: boolean;
};
/** Payload emitted when a user activates an event item. @keywords calendar event click payload */
export type CalendarBoardEventClickPayload = {
    /** Original event input object. @keywords event input */
    event: CalendarBoardEventInput;
    /** Normalized event descriptor. @keywords normalized event */
    normalized: CalendarBoardEventNormalized;
    /** Triggering DOM mouse event. @keywords nativeEvent click */
    nativeEvent: MouseEvent;
};
/** Payload emitted when a user clicks a calendar day cell. @keywords calendar day click payload */
export type CalendarBoardDayClickPayload = {
    /** Canonical ISO date string. @keywords date iso */
    date: CalendarDateString;
    /** Events occurring on that day. @keywords events day */
    events: readonly CalendarBoardEventNormalized[];
    /** Triggering DOM mouse event. @keywords nativeEvent click */
    nativeEvent: MouseEvent;
};
/** Payload emitted when a user clicks an hour slot in Day or Week timeline. @keywords calendar slot click payload hour time */
export type CalendarBoardSlotClickPayload = {
    /** Canonical ISO date string. @keywords date iso */
    date: CalendarDateString;
    /** Hour index (0..23). @keywords hour time */
    hour: number;
    /** Minutes since midnight. @keywords minutes time */
    minutes: number;
    /** Canonical HH:mm time string. @keywords time string */
    time: string;
    /** Triggering DOM mouse event. @keywords nativeEvent click */
    nativeEvent: MouseEvent;
};
/** Payload emitted when a user clicks the "+N more" overflow button. @keywords calendar more overflow click payload */
export type CalendarBoardMoreClickPayload = {
    /** Canonical ISO date string. @keywords date iso */
    date: CalendarDateString;
    /** All events occurring on that day. @keywords events day */
    events: readonly CalendarBoardEventNormalized[];
    /** Triggering DOM mouse event. @keywords nativeEvent click */
    nativeEvent: MouseEvent;
};
/** Weekday header cell metadata. @keywords calendar weekday header label */
export type CalendarWeekdayItem = {
    /** Short localized weekday label. @keywords label weekday */
    label: string;
    /** Full localized weekday label for accessibility. @keywords fullLabel accessibility weekday */
    fullLabel: string;
    /** JavaScript weekday index (0 = Sunday, 6 = Saturday). @keywords weekday index */
    weekday: number;
};
/** Static grid metadata for a single calendar day. @keywords calendar day item metadata grid */
export type CalendarDayItem = {
    /** Canonical ISO date string (YYYY-MM-DD). @keywords value date iso */
    value: CalendarDateString;
    /** Day of month (1-31). @keywords day month */
    day: number;
    /** One-based month number (1-12). @keywords month */
    month: number;
    /** Full four-digit year. @keywords year */
    year: number;
    /** JavaScript weekday index (0 = Sunday, 6 = Saturday). @keywords weekday index */
    weekday: number;
    /** Visible day label. @keywords label day */
    label: string;
    /** Full localized date label for assistive technologies. @keywords ariaLabel accessibility */
    ariaLabel: string;
    /** Whether the day belongs to an adjacent month. @keywords outside adjacent month */
    outside: boolean;
    /** Whether the day cannot be selected. @keywords disabled */
    disabled: boolean;
    /** Whether the day matches the current date. @keywords today current */
    today: boolean;
    /** Whether the day is the first column in its week row. @keywords weekStart */
    weekStart: boolean;
    /** Whether the day is the last column in its week row. @keywords weekEnd */
    weekEnd: boolean;
    /** Whether the day is the first day of its month. @keywords monthStart */
    monthStart: boolean;
    /** Whether the day is the last day of its month. @keywords monthEnd */
    monthEnd: boolean;
};
/** Dynamic selection, hover, and focus state for a calendar day. @keywords calendar day state selected hover focus range */
export type CalendarDayState = {
    /** Whether the day is selected. @keywords selected */
    selected: boolean;
    /** Whether the day is the start of the selected range. @keywords rangeStart selected */
    rangeStart: boolean;
    /** Whether the day is the end of the selected range. @keywords rangeEnd selected */
    rangeEnd: boolean;
    /** Whether the day lies inside the selected range. @keywords inRange selected */
    inRange: boolean;
    /** Whether the day lies inside the active hover preview range. @keywords inHoverRange hover */
    inHoverRange: boolean;
    /** Whether the day is the start of the active hover preview range. @keywords hoverStart hover */
    hoverStart: boolean;
    /** Whether the day is the end of the active hover preview range. @keywords hoverEnd hover */
    hoverEnd: boolean;
    /** Whether the day currently holds roving keyboard focus. @keywords focused keyboard */
    focused: boolean;
};
export type CalendarDayView = CalendarDayItem & CalendarDayState;
/** Single week row inside the calendar grid. @keywords calendar week row grid */
export type CalendarWeekRow = {
    /** Stable key equal to the first day's ISO date. @keywords key week */
    key: CalendarDateString;
    /** Seven ordered day items for the week. @keywords days week */
    days: CalendarDayItem[];
};
/** Slot payload for rendering a weekday header cell. @keywords calendar weekday slot header */
export type CalendarWeekdaySlot = {
    /** Weekday header metadata. @keywords item weekday */
    item: CalendarWeekdayItem;
};
/** Slot payload for rendering a calendar day cell. @keywords calendar day slot cell */
export type CalendarDaySlot = {
    /** Combined day metadata and interactive state. @keywords item day view */
    item: CalendarDayView;
};