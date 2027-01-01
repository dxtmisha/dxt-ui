// md5:15d9a568a817569505c134209c96b59c true
import { type ChartTreemapSimplePropsBasic } from '@dxtmisha/constructor/ChartTreemapSimple';
/** Runtime token value lists for adaptive, container and palette props. @keywords propsValues token values adaptive container palette */
export declare const propsValues: {
    adaptive: string[];
    container: string[];
    palette: string[];
};
/** Token-based prop values (adaptive breakpoints, container size, palette colors). @keywords PropsToken adaptive container palette breakpoints */
type PropsToken = {
    adaptive?: 'full' | 'compactAlways' | 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl';
    container?: 'compactSm' | 'compactMd' | 'compactLg' | 'compactXl' | 'compact2xl';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming props of ChartTreemapSimple: base props plus adaptive, container and palette tokens. @keywords ChartTreemapSimple props type */
export type ChartTreemapSimpleProps = ChartTreemapSimplePropsBasic & PropsToken;
/** Default prop values for ChartTreemapSimple (none defined). @keywords ChartTreemapSimple defaults props */
export declare const defaults: Record<never, never>;