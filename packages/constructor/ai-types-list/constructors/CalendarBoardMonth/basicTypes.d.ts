// md5:593117ca3c435765da07ebd860e9c741 true
import type { ConstrBind } from '@dxtmisha/functional';
/** Computed week layout with day cells, visible event lane segments, and hidden overflow counts. @keywords calendar board week layout overflow lanes */
export type CalendarBoardMonthWeekLayout = {
    /** Week row metadata. */
    week: CalendarWeekRow;
    /** Visible event segments packed into lanes. */
    visibleSegments: readonly CalendarBoardLaneSegment[];
    /** Number of visible lanes occupied. */
    visibleLaneCount: number;
    /** Hidden overflow event count per column (length 7). */
    hiddenCounts: readonly number[];
};
/** Slot payload for customizing a day cell header. @keywords calendar board day header slot */
export type CalendarBoardMonthDayHeaderSlot = {
    /** Day metadata. */
    day: CalendarDayItem;
    /** Formatted day label. */
    label: string;
    /** Events active on this day. */
    events: readonly CalendarBoardEventNormalized[];
};
/** Slot payload for customizing event item rendering. @keywords calendar board event slot */
export type CalendarBoardMonthEventSlot = {
    /** Normalized event descriptor. */
    event: CalendarBoardEventNormalized;
    /** Lane segment metadata; undefined inside overflow popover. */
    segment?: CalendarBoardLaneSegment;
};
/** Slot payload for extra content inside a day cell. @keywords calendar board day extra slot */
export type CalendarBoardMonthDayExtraSlot = {
    /** Day metadata. */
    day: CalendarDayItem;
    /** Events active on this day. */
    events: readonly CalendarBoardEventNormalized[];
};
/** Slot payload for customizing the overflow popover body. @keywords calendar board overflow popover slot */
export type CalendarBoardMonthMorePopoverSlot = {
    /** Target day metadata. */
    day: CalendarDayItem;
    /** All events on that day. */
    events: readonly CalendarBoardEventNormalized[];
    /** Closes the overflow popover. */
    close: () => void;
};
/** Component map for including CalendarBoardMonth. @keywords calendar board component include map */
export type CalendarBoardMonthComponentInclude = {
    /** CalendarBoardMonth component configuration. */
    calendarBoardMonth?: object;
};
/** Shared parent properties forwarded to an embedded CalendarBoardMonth component. @keywords calendar board props include parent */
export type CalendarBoardMonthPropsInclude<CalendarBoardMonth extends CalendarBoardMonthProps = CalendarBoardMonthProps> = {
    /** Additional attributes forwarded to CalendarBoardMonth. */
    monthAttrs?: ConstrBind<CalendarBoardMonth>;
};