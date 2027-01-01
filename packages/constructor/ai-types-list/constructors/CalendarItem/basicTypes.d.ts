// md5:12c0a3214d919bc006bc6efe2ce39973 true
import type { ConstrBind } from '@dxtmisha/functional';
/** Slot payload for CalendarItem default and extra slots @keywords calendar item slot props */
export type CalendarItemSlotProps = {
    /** Canonical ISO date string @keywords date iso value */
    value?: CalendarDateString;
    /** Display day label @keywords day label */
    label?: string | number;
    /** Full day view metadata when rendered in Calendar @keywords day view metadata */
    item?: CalendarDayView;
    /** Whether the day is selected @keywords selected state */
    selected: boolean;
    /** Whether the day is today @keywords today state */
    today: boolean;
    /** Whether the day is disabled @keywords disabled state */
    disabled: boolean;
    /** Whether the day belongs to an adjacent month @keywords outside month */
    outside: boolean;
};
/** Component inclusion map for CalendarItem @keywords calendar item component include */
export type CalendarItemComponentInclude = {
    /** CalendarItem component configuration @keywords calendar item config */
    calendarItem?: object;
};
/** Shared parent props forwarded to CalendarItem @keywords calendar item props include */
export type CalendarItemPropsInclude<Item extends CalendarItemProps = CalendarItemProps> = {
    /** Additional attributes forwarded to every CalendarItem @keywords item attrs */
    itemAttrs?: ConstrBind<Item>;
    /** Enables skeleton loading placeholders @keywords skeleton loading */
    isSkeleton?: boolean;
};
export type { CalendarDateString, CalendarDayItem, CalendarDaySlot, CalendarDayState, CalendarDayView };