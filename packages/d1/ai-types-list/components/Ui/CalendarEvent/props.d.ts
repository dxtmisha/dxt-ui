// md5:62c22b37e5b320688aef8ea554fc7db9 true
import { type CalendarEventPropsBasic } from '@dxtmisha/constructor/CalendarEvent';
/** Available values for calendar event properties. @keywords calendar event props values */
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    allDay?: boolean;
    card?: boolean;
    continuedStart?: boolean;
    continuedEnd?: boolean;
    compact?: boolean;
    selected?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Props for calendar event, combining basic event properties with display and palette tokens. @keywords calendar event props token palette */
export type CalendarEventProps = CalendarEventPropsBasic<IconProps> & PropsToken;
/** Default values for calendar event properties. @keywords calendar event defaults */
export declare const defaults: Record<never, never>;