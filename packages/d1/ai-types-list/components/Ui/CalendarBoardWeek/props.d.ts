// md5:a78968b74eb34611043d1b79c88dcfd7 true
import { type CalendarBoardWeekPropsBasic } from '@dxtmisha/constructor/CalendarBoardWeek';
/** Available palette values for the component. @keywords propsValues palette values list */
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    bordered?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties of the calendar week board, extending basic props with event, scrollbar and token options. @keywords calendarBoardWeek props palette bordered disabled readonly */
export type CalendarBoardWeekProps = CalendarBoardWeekPropsBasic<CalendarEventProps, ScrollbarProps> & PropsToken;
/** Default values for the calendar week board properties. @keywords defaults calendarBoardWeek */
export declare const defaults: Record<never, never>;
export {};