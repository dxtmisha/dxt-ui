// md5:e00d3480bcb6624206b016e783aaea66 true
import type { ConstrBind } from '@dxtmisha/functional';
/** Visibility flags for calendar board view modes. @keywords calendar board views visibility mode */
export type CalendarBoardViewsVisibilityProps = {
    views?: readonly CalendarBoardView[];
    showDay?: boolean;
    showWeek?: boolean;
    showMonth?: boolean;
    showYear?: boolean;
};
/** Option item for view selection (SegmentControl). @keywords calendar board view option segment control */
export type CalendarBoardViewsOption = {
    label: string;
    value: CalendarBoardView;
    disabled?: boolean;
    readonly?: boolean;
};
/** Component include map for CalendarBoardViews. @keywords calendar board views component include */
export type CalendarBoardViewsComponentInclude = {
    calendarBoardViews?: object;
};
/** Shared parent props forwarded to embedded CalendarBoardViews. @keywords calendar board views props include forwarded */
export type CalendarBoardViewsPropsInclude<Views extends CalendarBoardViewsProps = CalendarBoardViewsProps> = {
    viewsAttrs?: ConstrBind<Views>;
};