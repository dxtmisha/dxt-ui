// md5:df8f70e06892997ad1a23f5030d83964 true
import { type ClockDialPropsBasic } from '@dxtmisha/constructor/ClockDial';
/** Available ClockDial property values for `type` and `palette`. @keywords ClockDial propsValues type palette options */
export declare const propsValues: {
    type: string[];
    palette: string[];
};
type PropsToken = {
    disabled?: boolean;
    readonly?: boolean;
    type?: '12' | '24' | 'minute' | 'second';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** ClockDial props combining base props with token overrides. @keywords ClockDial props disabled readonly type palette */
export type ClockDialProps = ClockDialPropsBasic & PropsToken;
/** Default ClockDial property values. @keywords ClockDial defaults default props */
export declare const defaults: Record<never, never>;