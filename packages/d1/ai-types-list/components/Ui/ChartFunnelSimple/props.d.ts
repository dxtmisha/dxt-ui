// md5:0387ba0d27762a7b0ef785f92759be60 true
import { type ChartFunnelSimplePropsBasic } from '@dxtmisha/constructor/ChartFunnelSimple';
/** Available token values for each property. @keywords propsValues tokens options list */
export declare const propsValues: {
    align: string[];
    adaptive: string[];
    container: string[];
    palette: string[];
};
type PropsToken = {
    align?: 'start' | 'center';
    adaptive?: 'full' | 'compactAlways' | 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl';
    container?: 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties of the ChartFunnelSimple funnel chart. @keywords ChartFunnelSimple props type funnel palette align adaptive container */
export type ChartFunnelSimpleProps = ChartFunnelSimplePropsBasic & PropsToken;
/** Default values for ChartFunnelSimple properties. @keywords defaults values props */
export declare const defaults: Record<never, never>;