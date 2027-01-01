// md5:88736d95ef89f768d5df9ef587aac9c3 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';

export type CalendarBoardMonthComponents = ButtonComponentInclude & CalendarEventComponentInclude & CalendarWeekdaysComponentInclude & WindowComponentInclude;

/** Available month-calendar events. @keywords calendar month events emits */
export type CalendarBoardMonthEmits = {
    /** Fires when an event item is clicked. @keywords event click */
    eventClick: [payload: CalendarBoardEventClickPayload];
    /** Fires when a day cell is clicked. @keywords day click */
    dayClick: [payload: CalendarBoardDayClickPayload];
    /** Fires when the "+N more" overflow trigger is clicked. @keywords more click overflow */
    moreClick: [payload: CalendarBoardMoreClickPayload];
};

export interface CalendarBoardMonthExpose extends ConstrExpose<HTMLDivElement, object> {}

/** Available month-calendar slots. @keywords calendar month slots */
export interface CalendarBoardMonthSlots {
    /** Customizes the day-cell header. @keywords day header slot */
    dayHeader?(props: CalendarBoardMonthDayHeaderSlot): any;
    /** Customizes an event pill/bar render. @keywords event slot */
    event?(props: CalendarBoardMonthEventSlot): any;
    /** Adds extra markers in the day-cell header. @keywords day extra slot */
    dayExtra?(props: CalendarBoardMonthDayExtraSlot): any;
    /** Customizes the "+N more" overflow popover. @keywords more popover slot */
    morePopover?(props: CalendarBoardMonthMorePopoverSlot): any;
}

/** CSS class map for month-calendar sub-elements. @keywords calendar month classes styles */
export type CalendarBoardMonthClasses = {
    main: ConstrClass;
    weekdays: string;
    grid: string;
    week: string;
    cells: string;
    cell: string;
    cellSelected: string;
    cellOutside: string;
    cellWeekend: string;
    cellHeader: string;
    cellNumber: string;
    cellNumberToday: string;
    cellExtra: string;
    cellDots: string;
    cellDot: string;
    lanes: string;
    laneItem: string;
    moreRow: string;
    moreCell: string;
    moreButton: string;
    popover: string;
    popoverHeader: string;
    popoverList: string;
    popoverEmpty: string;
    agenda: string;
    agendaHeader: string;
    agendaList: string;
    agendaEmpty: string;
};