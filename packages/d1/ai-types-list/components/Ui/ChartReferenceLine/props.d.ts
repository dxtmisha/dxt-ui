// md5:74bb2bb1c7df6fbe3643dab8dd1f9809 true
import { type ChartReferenceLinePropsBasic } from '@dxtmisha/constructor/ChartReferenceLine';
/** Available values for lineStyle and palette. @keywords propsValues lineStyle palette available values */
export declare const propsValues: {
    lineStyle: string[];
    palette: string[];
};
type PropsToken = {
    lineStyle?: 'solid' | 'dashed' | 'dotted';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties for ChartReferenceLine. @keywords ChartReferenceLine props incoming properties type */
export type ChartReferenceLineProps = ChartReferenceLinePropsBasic & PropsToken;
/** Default values for ChartReferenceLine properties. @keywords ChartReferenceLine defaults default values */
export declare const defaults: Record<never, never>;