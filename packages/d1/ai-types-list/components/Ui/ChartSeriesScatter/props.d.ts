// md5:a30e33247150d786b11ab9c826304113 true
import { type ChartSeriesScatterPropsBasic } from '@dxtmisha/constructor/ChartSeriesScatter';
/** Available property values for point style, shape, and palette. @keywords props values options scatter */
export declare const propsValues: {
    pointStyle: string[];
    shape: string[];
    palette: string[];
};
type PropsToken = {
    pointStyle?: 'filled' | 'tinted' | 'outlined';
    shape?: 'circle' | 'square' | 'diamond' | 'triangle';
    coloredLabel?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Scatter series chart property contract combining base props with token-based style options. @keywords scatter chart series props scatter plot */
export type ChartSeriesScatterProps = ChartSeriesScatterPropsBasic & PropsToken;
/** Default property values for the scatter series chart. @keywords defaults scatter chart */
export declare const defaults: Record<never, never>;