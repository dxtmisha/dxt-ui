// md5:4ccc9a10339cf37f8572d390c3fae418 true
import { type CalendarBoardMonthPropsBasic } from '@dxtmisha/constructor/CalendarBoardMonth';
/** Available palette values for CalendarBoardMonth. @keywords CalendarBoardMonth palette values */
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    bordered?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Props for CalendarBoardMonth, combining base props with event, button, window, and token modifiers. @keywords CalendarBoardMonth props calendar month */
export type CalendarBoardMonthProps = CalendarBoardMonthPropsBasic<CalendarEventProps, ButtonProps, WindowProps> & PropsToken;
/** Default prop values for CalendarBoardMonth. @keywords CalendarBoardMonth defaults props */
export declare const defaults: Record<never, never>;
export {};