// md5:6919493a8e2496fea94ad6a6f3dbc9d6 true
import { type CalendarPropsBasic } from '@dxtmisha/constructor/Calendar';
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    disabled?: boolean;
    readonly?: boolean;
    range?: boolean;
    showOutsideDays?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Calendar component props with palette and display options. @keywords calendar props palette range disabled readonly showOutsideDays */
export type CalendarProps = CalendarPropsBasic & PropsToken;
/** Default calendar property values. @keywords calendar defaults */
export declare const defaults: Record<never, never>;
export {};