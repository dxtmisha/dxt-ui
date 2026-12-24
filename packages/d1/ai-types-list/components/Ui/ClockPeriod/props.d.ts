// md5:ae0ac3af9d98e922d2d9f00998fa4349 true
import { type ClockPeriodPropsBasic } from '@dxtmisha/constructor/ClockPeriod';
export declare const propsValues: {
    orientation: string[];
    palette: string[];
};
type PropsToken = {
    readonly?: boolean;
    disabled?: boolean;
    orientation?: 'vertical' | 'horizontal';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming ClockPeriod properties combined with token props. @keywords ClockPeriod props orientation palette readonly disabled */
export type ClockPeriodProps = ClockPeriodPropsBasic & PropsToken;
/** Default values for ClockPeriod properties. @keywords ClockPeriod defaults */
export declare const defaults: Record<never, never>;
export {};