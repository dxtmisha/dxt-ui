// md5:7245b684ac9c5b90ecd95869fc6a6a6d true
import { type ClockInputPropsBasic } from '@dxtmisha/constructor/ClockInput';
/** Available values for ClockInput properties. @keywords ClockInput propsValues mode size palette */
export declare const propsValues: {
    mode: string[];
    size: string[];
    palette: string[];
};
type PropsToken = {
    disabled?: boolean;
    readonly?: boolean;
    mode?: 'input' | 'button';
    size?: 'sm' | 'md' | 'lg';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties for ClockInput. @keywords ClockInput props token */
export type ClockInputProps = ClockInputPropsBasic & PropsToken;
/** Default values for ClockInput properties. @keywords ClockInput defaults */
export declare const defaults: Record<never, never>;