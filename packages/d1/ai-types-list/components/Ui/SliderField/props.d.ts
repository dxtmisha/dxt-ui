// md5:36020861a7ac89969350071295c54956 true
import { type SliderFieldPropsBasic } from '@dxtmisha/constructor/SliderField';
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    disabled?: boolean;
    vertical?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming SliderField properties: base slider/field props combined with palette and orientation tokens. @keywords slider field props palette vertical disabled */
export type SliderFieldProps = SliderFieldPropsBasic<IconProps, FieldLabelProps, FieldMessageProps, SliderProps> & PropsToken;
/** Default property values for SliderField. @keywords slider field defaults */
export declare const defaults: Record<never, never>;
export {};