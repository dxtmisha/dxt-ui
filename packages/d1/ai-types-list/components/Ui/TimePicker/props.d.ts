// md5:85c458fe49476f7350e1d6e6f3a1ead0 true
/** Available property values for the time picker component. @keywords props values orientation palette */
export declare const propsValues: {
    orientation: string[];
    palette: string[];
};
type PropsToken = {
    disabled?: boolean;
    readonly?: boolean;
    inputMode?: boolean;
    orientation?: 'vertical' | 'horizontal';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties for the time picker component, combining base props with token-based state options. @keywords timePicker props properties token disabled readonly inputMode orientation palette */
export type TimePickerProps = TimePickerPropsBasic & PropsToken;
/** Default values for the time picker properties. @keywords timePicker defaults */
export declare const defaults: Record<never, never>;