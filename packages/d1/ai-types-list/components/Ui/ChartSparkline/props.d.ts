// md5:0143d3a99b1429990c6b408208a7692e true
import { type ChartSparklinePropsBasic } from '@dxtmisha/constructor/ChartSparkline';
/** Available option values for ChartSparkline properties. @keywords chart sparkline props values variant curve lineStyle size palette */
export declare const propsValues: {
    variant: string[];
    curve: string[];
    lineStyle: string[];
    size: string[];
    palette: string[];
};
type PropsToken = {
    variant?: 'line' | 'area' | 'bar';
    curve?: 'smooth' | 'linear' | 'step';
    lineStyle?: 'solid' | 'dashed' | 'dotted';
    size?: 'sm' | 'md' | 'lg';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties for ChartSparkline. @keywords chart sparkline props options */
export type ChartSparklineProps = ChartSparklinePropsBasic & PropsToken;
/** Default property values for ChartSparkline. @keywords chart sparkline defaults */
export declare const defaults: Record<never, never>;