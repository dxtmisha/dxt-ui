// md5:792e6c32c79337402b3815b73fcb5edc true
import { type ChartSeriesBarPropsBasic } from '@dxtmisha/constructor/ChartSeriesBar';
export declare const propsValues: {
    variant: string[];
    palette: string[];
};
type PropsToken = {
    variant?: 'solid' | 'onsubtle';
    isStacked?: boolean;
    groupBar?: boolean;
    parry?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
export type ChartSeriesBarProps = ChartSeriesBarPropsBasic & PropsToken;
export declare const defaults: Record<never, never>;
export {};