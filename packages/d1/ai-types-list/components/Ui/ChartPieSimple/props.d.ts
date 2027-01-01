// md5:47ae71f951fb3ac0b492156899cb4b52 true
import { type ChartPieSimplePropsBasic } from '@dxtmisha/constructor/ChartPieSimple';
/** Predefined option values for props: legendPosition, adaptive, container, palette. @keywords options values enum levels */
export declare const propsValues: {
    legendPosition: string[];
    adaptive: string[];
    container: string[];
    palette: string[];
};
type PropsToken = {
    donut?: boolean;
    legendPosition?: 'bottom' | 'right';
    adaptive?: 'full' | 'compactAlways' | 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl';
    container?: 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Type describing incoming properties of ChartPieSimple. @keywords props type properties legend donut palette adaptive container */
export type ChartPieSimpleProps = ChartPieSimplePropsBasic & PropsToken;
/** Default values for properties. @keywords defaults initial values */
export declare const defaults: Record<never, never>;
export {};