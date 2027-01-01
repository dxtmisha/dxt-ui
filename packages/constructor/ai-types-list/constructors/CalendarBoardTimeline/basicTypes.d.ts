// md5:d16af71f0793aca1513f5098cca8abe9 true
import type { ConstrBind } from '@dxtmisha/functional';
/** Day column descriptor in timeline board. @keywords calendar timeline day column */
export type CalendarBoardTimelineDay = {
    /** ISO date string. */
    date: CalendarDateString;
    /** Day of month (1-31). */
    day: number;
    /** Weekday index (0-6). */
    weekday: number;
    /** Short localized weekday label. */
    weekdayLabel: string;
    /** Accessible full date label. */
    ariaLabel: string;
    /** Whether column is today. */
    today: boolean;
    /** Whether column is weekend. */
    weekend: boolean;
    /** Positioned timed event blocks for this day. */
    timedSegments: readonly CalendarBoardTimedSegment[];
};
/** Hour row descriptor in timeline board. @keywords calendar timeline hour row */
export type CalendarBoardTimelineHour = {
    /** Hour index (0-23). */
    hour: number;
    /** Minutes since midnight. */
    minutes: number;
    /** Canonical HH:00 string. */
    time: string;
    /** Localized gutter time label. */
    label: string;
};
/** Slot payload for customizing timeline day header. @keywords calendar timeline slot day header */
export type CalendarBoardTimelineDayHeaderSlot = {
    /** Day column descriptor. */
    day: CalendarBoardTimelineDay;
};
/** Slot payload for customizing timeline event. @keywords calendar timeline slot event */
export type CalendarBoardTimelineEventSlot = {
    /** Normalized event descriptor. */
    event: CalendarBoardEventNormalized;
    /** True when rendered in all-day banner strip. */
    allDay: boolean;
    /** Timed positioning metadata for hour grid. */
    timedSegment?: CalendarBoardTimedSegment;
    /** Lane metadata for all-day strip. */
    laneSegment?: CalendarBoardLaneSegment;
};
/** Slot payload for customizing hour label in time gutter. @keywords calendar timeline slot time label */
export type CalendarBoardTimelineTimeLabelSlot = {
    /** Hour descriptor. */
    hour: CalendarBoardTimelineHour;
};
/** Component map for including CalendarBoardTimeline. @keywords calendar timeline component include map */
export type CalendarBoardTimelineComponentInclude = {
    /** CalendarBoardTimeline component configuration. */
    calendarBoardTimeline?: object;
};
/** Shared parent properties forwarded to embedded CalendarBoardTimeline component. @keywords calendar timeline props include */
export type CalendarBoardTimelinePropsInclude<CalendarBoardTimeline extends CalendarBoardTimelineProps = CalendarBoardTimelineProps> = {
    /** Additional attributes forwarded to CalendarBoardTimeline. */
    timelineAttrs?: ConstrBind<CalendarBoardTimeline>;
};