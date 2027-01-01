// md5:9573e2602765613a6495a93ea00c75c9 true
/** Default prop option values for adaptive, container, and palette. @keywords calendar multiple props defaults values tokens */
export declare const propsValues: {
    adaptive: string[];
    container: string[];
    palette: string[];
};
/** Token-based prop overrides for CalendarMultiple. @keywords calendar multiple props token overrides */
type PropsToken = {
    disabled?: boolean;
    readonly?: boolean;
    range?: boolean;
    adaptive?: 'desktop' | 'mobileAlways' | 'mobileSm' | 'mobileMd' | 'mobileLg' | 'mobileXl' | 'mobile2xl';
    container?: 'mobileSm' | 'mobileMd' | 'mobileLg' | 'mobileXl' | 'mobile2xl';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming props for CalendarMultiple. @keywords calendar multiple props properties */
export type CalendarMultipleProps = CalendarMultiplePropsBasic & PropsToken;
/** Default property values for CalendarMultiple. @keywords calendar multiple defaults */
export declare const defaults: Record<never, never>;