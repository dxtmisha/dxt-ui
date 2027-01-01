// md5:883bb73c79c3fd179ef254cae083ada9 true
import { type ChartRadarSimplePropsBasic } from '@dxtmisha/constructor/ChartRadarSimple';
export declare const propsValues: {
    gridShape: string[];
    areaStyle: string[];
    legendPosition: string[];
    adaptive: string[];
    container: string[];
    palette: string[];
};
type PropsToken = {
    gridShape?: 'polygon' | 'circle';
    areaStyle?: 'tinted' | 'soft' | 'none';
    legendPosition?: 'bottom' | 'right';
    adaptive?: 'full' | 'compactAlways' | 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl';
    container?: 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
export type ChartRadarSimpleProps = ChartRadarSimplePropsBasic & PropsToken;
export declare const defaults: Record<never, never>;
export {};