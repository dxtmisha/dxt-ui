// md5:1d7e7ae12e801bde7150386a2ef9e297 true
import { type ChartTooltipPropsBasic } from '@dxtmisha/constructor/ChartTooltip';
/** Default property values. @keywords props values palette */
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
export type ChartTooltipProps = ChartTooltipPropsBasic & PropsToken;
/** Default component properties. @keywords defaults chart tooltip */
export declare const defaults: Record<never, never>;
export {};