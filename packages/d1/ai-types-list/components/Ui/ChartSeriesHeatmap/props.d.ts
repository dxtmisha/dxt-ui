// md5:0e589973f1ec222062d450777881fe09 true
import { type ChartSeriesHeatmapPropsBasic } from '@dxtmisha/constructor/ChartSeriesHeatmap';
/** Default property values. @keywords propsValues defaults */
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    coloredLabel?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties for chart series heatmap. @keywords chart heatmap props */
export type ChartSeriesHeatmapProps = ChartSeriesHeatmapPropsBasic & PropsToken;
/** Default values for properties. @keywords defaults */
export declare const defaults: Record<never, never>;