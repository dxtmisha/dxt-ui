// md5:8c52944fc2177e25064bb05a707b6d93 true
import { type ChartBarSimplePropsBasic } from '@dxtmisha/constructor/ChartBarSimple';
export declare const propsValues: {
    orientation: string[];
    adaptive: string[];
    container: string[];
    palette: string[];
};
type PropsToken = {
    orientation?: 'vertical' | 'horizontal';
    adaptive?: 'full' | 'compactAlways' | 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl';
    container?: 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
export type ChartBarSimpleProps = ChartBarSimplePropsBasic & PropsToken;
/** Allowed values for each chart bar simple prop. @keywords chart bar simple props values options list */
export declare const propsValues: {
    orientation: string[];
    adaptive: string[];
    container: string[];
    palette: string[];
};
/** Default values for chart bar simple props. @keywords chart bar simple defaults initial values */
export declare const defaults: Record<never, never>;
export {};