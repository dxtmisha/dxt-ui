// md5:7d9088e58a8e0e0bb5470d60dd6e4fd8 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type CalendarBoardYearComponents = CalendarComponentInclude;
/** Events emitted by CalendarBoardYear for month header and day clicks. @keywords calendar board year events emits monthClick dayClick */
export type CalendarBoardYearEmits = {
    /** Emitted on month header click to drill into that month. @keywords monthClick month header drill */
    monthClick: [payload: CalendarBoardYearMonthClickPayload];
    /** Emitted on day click inside a mini-month. @keywords dayClick day click mini-month */
    dayClick: [payload: CalendarBoardDayClickPayload];
};
export interface CalendarBoardYearExpose extends ConstrExpose<HTMLDivElement, object> {}
export interface CalendarBoardYearSlots {}
/** CSS class names for CalendarBoardYear layout elements. @keywords calendar board year classes styles css */
export type CalendarBoardYearClasses = {
    /** Root element classes. @keywords main root */
    main: ConstrClass;
    grid: string;
    month: string;
    monthHeader: string;
    monthTitle: string;
    calendar: string;
    dots: string;
    dot: string;
    dotSelected: string;
};