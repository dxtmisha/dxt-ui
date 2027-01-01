// md5:e3b7d0a92625c340f12116d74e423399 true
import { type CalendarItemPropsBasic } from '@dxtmisha/constructor/CalendarItem';
/** Available values for component props. */
export declare const propsValues: {
    size: string[];
    palette: string[];
};
type PropsToken = {
    selected?: boolean;
    today?: boolean;
    rangeStart?: boolean;
    rangeEnd?: boolean;
    inRange?: boolean;
    inHoverRange?: boolean;
    hoverStart?: boolean;
    hoverEnd?: boolean;
    outside?: boolean;
    hidden?: boolean;
    edgeStart?: boolean;
    edgeEnd?: boolean;
    focused?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming calendar item properties. @keywords calendar item props */
export type CalendarItemProps = CalendarItemPropsBasic & PropsToken;
/** Default values for calendar item properties. @keywords calendar item defaults */
export declare const defaults: Record<never, never>;
export {};