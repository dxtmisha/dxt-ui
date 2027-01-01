// md5:0c8b7fa1b226fba72d1a4847c6852d40 true
import { type CalendarBoardPropsBasic } from '@dxtmisha/constructor/CalendarBoard';
/** Default palette color values available for the calendar board. @keywords calendar board palette colors values list */
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    bordered?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Props for the CalendarBoard component: base board props extended with style token options. @keywords calendar board props interface types */
export type CalendarBoardProps = CalendarBoardPropsBasic<ButtonProps, CalendarBoardViewsProps, CalendarBoardDayProps, CalendarBoardWeekProps, CalendarBoardMonthProps, CalendarBoardYearProps> & PropsToken;
/** Default property values for the CalendarBoard component. @keywords calendar board defaults values */
export declare const defaults: Record<never, never>;
export {};