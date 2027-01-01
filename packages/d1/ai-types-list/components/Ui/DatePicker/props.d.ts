// md5:67f247bc29f39592b725ce8aeea0f2c4 true
import { type DatePickerPropsBasic } from '@dxtmisha/constructor/DatePicker';
/** Available property values for date picker. @keywords datepicker props values palette colors */
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    disabled?: boolean;
    readonly?: boolean;
    range?: boolean;
    inputMode?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Date picker props combining base props with token overrides. @keywords datepicker props type */
export type DatePickerProps = DatePickerPropsBasic & PropsToken;
/** Default property values for date picker. @keywords datepicker defaults */
export declare const defaults: Record<never, never>;
export {};