// md5:fb861fa7aa1f61fc7d2050ecca4304ec true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Component includes required for CalendarBoard. @keywords calendar board components includes */
export type CalendarBoardComponents = ButtonComponentInclude & CalendarBoardDayComponentInclude & CalendarBoardMonthComponentInclude & CalendarBoardViewsComponentInclude & CalendarBoardWeekComponentInclude & CalendarBoardYearComponentInclude;
/** Events emitted by CalendarBoard. @keywords calendar board emits events */
export type CalendarBoardEmits = {
  /** Two-way binding update for view. @keywords update view */
  'update:view': [view: CalendarBoardView];
  /** Two-way binding update for viewDate. @keywords update viewDate anchor date */
  'update:viewDate': [date: CalendarDateString];
  /** Emitted on navigation via toolbar or drill-down. @keywords navigate navigation */
  'navigate': [payload: CalendarBoardNavigatePayload];
  /** Emitted when a user clicks an event. @keywords eventClick event */
  'eventClick': [payload: CalendarBoardEventClickPayload];
  /** Emitted when a user clicks a day cell or header. @keywords dayClick day */
  'dayClick': [payload: CalendarBoardDayClickPayload];
  /** Emitted when a user clicks an hour slot in Day/Week view. @keywords slotClick time slot */
  'slotClick': [payload: CalendarBoardSlotClickPayload];
  /** Emitted when a user clicks "+N more" in Month view. @keywords moreClick overflow */
  'moreClick': [payload: CalendarBoardMoreClickPayload];
};
/** Exposed properties and methods for CalendarBoard. @keywords calendar board expose */
export interface CalendarBoardExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Returns current active view mode. @keywords getView view */
  getView(): CalendarBoardView;
  /** Switches active view mode. @keywords setView view */
  setView(view: CalendarBoardView): void;
  /** Returns current canonical anchor date. @keywords getViewDate date */
  getViewDate(): CalendarDateString;
  /** Jumps to the specified canonical ISO date. @keywords setViewDate date */
  setViewDate(date: CalendarDateString): void;
  /** Navigates backward by one period. @keywords previous navigation */
  previous(): void;
  /** Navigates forward by one period. @keywords next navigation */
  next(): void;
  /** Jumps to today's date. @keywords goToday today */
  goToday(): void;
}
/** Available slots for CalendarBoard. @keywords calendar board slots */
export interface CalendarBoardSlots {
  /** Extra content at toolbar start (e.g. add button). @keywords toolbarStart toolbar */
  toolbarStart?(props: CalendarBoardToolbarSlot): any;
  /** Custom center toolbar slot overriding CalendarBoardViews. @keywords toolbarCenter toolbar */
  toolbarCenter?(props: CalendarBoardToolbarSlot): any;
  /** Extra content at toolbar end (e.g. search/filter). @keywords toolbarEnd toolbar */
  toolbarEnd?(props: CalendarBoardToolbarSlot): any;
  /** Customizes Month day cell header. @keywords dayHeader month day */
  dayHeader?(props: CalendarBoardMonthDayHeaderSlot): any;
  /** Customizes event rendering across Month, Week, and Day views. @keywords event render */
  event?(props: CalendarBoardMonthEventSlot | CalendarBoardTimelineEventSlot): any;
  /** Extra markers in Month day cell header. @keywords dayExtra month day */
  dayExtra?(props: CalendarBoardMonthDayExtraSlot): any;
  /** Customizes Month overflow popover. @keywords morePopover overflow */
  morePopover?(props: CalendarBoardMonthMorePopoverSlot): any;
  /** Customizes timeline hour labels. @keywords timeLabel timeline */
  timeLabel?(props: CalendarBoardTimelineTimeLabelSlot): any;
}
/** CSS classes for CalendarBoard elements. @keywords calendar board classes */
export type CalendarBoardClasses = {
  main: ConstrClass;
  toolbar: string;
  toolbarStart: string;
  toolbarCenter: string;
  toolbarEnd: string;
  title: string;
  titleMonth: string;
  titleYear: string;
  views: string;
  navigation: string;
  body: string;
};