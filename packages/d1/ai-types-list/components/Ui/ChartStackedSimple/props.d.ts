// md5:662e3254a38321907e8ceab562181ed8 true
import { type ChartStackedSimplePropsBasic } from '@dxtmisha/constructor/ChartStackedSimple';
/** Available values for the component's properties. @keywords propsValues values options chart stacked simple sizes palette */
export declare const propsValues: {
    size: string[];
    adaptive: string[];
    container: string[];
    palette: string[];
};
type PropsToken = {
    size?: 'sm' | 'md' | 'lg';
    adaptive?: 'full' | 'compactAlways' | 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl';
    container?: 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties with size, adaptive, container and palette tokens. @keywords ChartStackedSimpleProps props properties tokens type */
export type ChartStackedSimpleProps = ChartStackedSimplePropsBasic & PropsToken;
/** Default values for the component's properties. @keywords defaults chart stacked simple */
export declare const defaults: Record<never, never>;