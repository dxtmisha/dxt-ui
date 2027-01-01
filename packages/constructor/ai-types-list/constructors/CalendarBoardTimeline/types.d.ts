// md5:c9bf31c9b1f3e55fafc5a77dadec4b71 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Interface for describing which components need to be connected for work. @keywords calendar board timeline components include */
export type CalendarBoardTimelineComponents = CalendarEventComponentInclude & ScrollbarComponentInclude;
/** Type describing available events. @keywords calendar board timeline emits events */
export type CalendarBoardTimelineEmits = {
    /** Emitted when a user clicks an event item @keywords eventClick click event */
    eventClick: [payload: CalendarBoardEventClickPayload];
    /** Emitted when a user clicks a day header @keywords dayClick click day header */
    dayClick: [payload: CalendarBoardDayClickPayload];
    /** Emitted when a user clicks an hourly slot cell @keywords slotClick click slot hour */
    slotClick: [payload: CalendarBoardSlotClickPayload];
};
/** Type describing available properties. @keywords calendar board timeline expose */
export interface CalendarBoardTimelineExpose extends ConstrExpose<HTMLDivElement, object> {
}
/** Type describing available slots. @keywords calendar board timeline slots */
export interface CalendarBoardTimelineSlots {
    /** Customizes a day column header @keywords dayHeader slot header */
    dayHeader?(props: CalendarBoardTimelineDayHeaderSlot): any;
    /** Customizes an event pill or timed block @keywords event slot item */
    event?(props: CalendarBoardTimelineEventSlot): any;
    /** Customizes an hour label in the time gutter @keywords timeLabel slot hour gutter */
    timeLabel?(props: CalendarBoardTimelineTimeLabelSlot): any;
}
/** Type describing subclasses. @keywords calendar board timeline classes */
export type CalendarBoardTimelineClasses = {
    /** Root element classes */
    main: ConstrClass;
    viewport: string;
    header: string;
    headerGutter: string;
    headerDays: string;
    headerDay: string;
    headerDayToday: string;
    headerDayWeekend: string;
    headerWeekday: string;
    headerNumber: string;
    headerNumberToday: string;
    allDay: string;
    allDayGutter: string;
    allDayLanes: string;
    allDayItem: string;
    scroll: string;
    body: string;
    gutter: string;
    gutterHour: string;
    columns: string;
    column: string;
    columnToday: string;
    columnWeekend: string;
    slot: string;
    eventsLayer: string;
    eventItem: string;
    nowLine: string;
    nowDot: string;
};