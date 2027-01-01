// md5:8d65f81ac81ba3dc8daaf669989f1ff3 true
import { type CalendarSelectPropsBasic } from '@dxtmisha/constructor/CalendarSelect';
/** Predefined values for component properties. @keywords props, values, palette */
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    disabled?: boolean;
    readonly?: boolean;
    range?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Properties for the CalendarSelect component. @keywords calendar, select, props, properties */
export type CalendarSelectProps = CalendarSelectPropsBasic & PropsToken;
/** Default values for properties. @keywords defaults, default, properties */
export declare const defaults: Record<never, never>;