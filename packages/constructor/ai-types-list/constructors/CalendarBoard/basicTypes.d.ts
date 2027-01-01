// md5:13f00c073b191757c48bd81937e3b953 true
import type { ConstrBind } from '@dxtmisha/functional';
export type CalendarBoardTitleParts = {
    primary: string;
    secondary?: string;
};
export type CalendarBoardNavigatePayload = {
    view: CalendarBoardView;
    viewDate: CalendarDateString;
};
/** Slot payload provided to #toolbarStart and #toolbarEnd slots. @keywords toolbar slot payload navigation */
export type CalendarBoardToolbarSlot = {
    view: CalendarBoardView;
    viewDate: CalendarDateString;
    setView: (view: CalendarBoardView) => void;
    previous: () => void;
    next: () => void;
    goToday: () => void;
};
export type CalendarBoardComponentInclude = {
    calendarBoard?: object;
};
/** Shared parent properties forwarded to an embedded CalendarBoard component. @keywords calendarBoard include props attrs */
export type CalendarBoardPropsInclude<CalendarBoard extends CalendarBoardProps = CalendarBoardProps> = {
    calendarBoardAttrs?: ConstrBind<CalendarBoard>;
};