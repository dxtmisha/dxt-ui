// md5:29b7ff9f948d27284f911525688888d5 true
import { type InputTimePropsBasic } from '@dxtmisha/constructor/InputTime';
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties for the time input component. @keywords input time props palette */
export type InputTimeProps = InputTimePropsBasic & PropsToken;
/** Available palette color values for the time input component. @keywords input time palette colors values */
export declare const propsValues: {
    palette: string[];
};
/** Default values for the time input component properties. @keywords input time defaults properties */
export declare const defaults: Record<never, never>;
export {};