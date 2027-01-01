// md5:18bb185520586cc825eaa915fa407e0c true
import { type ChartGaugeSimplePropsBasic } from '@dxtmisha/constructor/ChartGaugeSimple';
/** Available option values for gauge properties. @keywords props values options gauge */
export declare const propsValues: {
    shape: string[];
    legendPosition: string[];
    adaptive: string[];
    container: string[];
    palette: string[];
};
/** Tokenized gauge props for shape, layout, responsiveness, container, and palette. @keywords props token shape legend adaptive container palette */
type PropsToken = {
    shape?: 'arch' | 'semicircle' | 'circle';
    legendPosition?: 'bottom' | 'right';
    adaptive?: 'full' | 'compactAlways' | 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl';
    container?: 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties for ChartGaugeSimple. @keywords props gauge chart */
export type ChartGaugeSimpleProps = ChartGaugeSimplePropsBasic & PropsToken;
/** Default values for gauge properties. @keywords defaults gauge */
export declare const defaults: Record<never, never>;