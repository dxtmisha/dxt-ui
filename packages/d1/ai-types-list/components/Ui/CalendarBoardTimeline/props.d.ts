// md5:b2349830fe160c91e0b6705839b4520e true
import { type CalendarBoardTimelinePropsBasic } from '@dxtmisha/constructor/CalendarBoardTimeline';
/** Default property values for the component. @keywords propsValues defaults palette */
export declare const propsValues: { palette: string[] };
type PropsToken = {
    bordered?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties for the CalendarBoardTimeline component. @keywords CalendarBoardTimeline props properties */
export type CalendarBoardTimelineProps = CalendarBoardTimelinePropsBasic<CalendarEventProps, ScrollbarProps> & PropsToken;
/** Default component property values. @keywords defaults properties */
export declare const defaults: Record<never, never>;
export {};