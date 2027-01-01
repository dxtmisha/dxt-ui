// md5:ea43e624fab5dda90cdd4c3984385d99 true
import { type TimelinePropsBasic } from '@dxtmisha/constructor/Timeline';
/** Allowed values for Timeline properties. @keywords timeline props values direction align size palette */
export declare const propsValues: {
    direction: string[];
    align: string[];
    size: string[];
    palette: string[];
};
type PropsToken = {
    direction?: 'vertical' | 'horizontal';
    align?: 'start' | 'alternate' | 'end';
    compact?: boolean;
    size?: 'sm' | 'md';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Props for the Timeline component, combining base props with token variants. @keywords timeline props type */
export type TimelineProps = TimelinePropsBasic<IconProps> & PropsToken;
/** Default values for Timeline properties. @keywords timeline defaults */
export declare const defaults: Record<never, never>;