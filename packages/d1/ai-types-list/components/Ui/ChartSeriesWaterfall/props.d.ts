// md5:04dc3a346c65f621973f1f784cc625d3 true
import { type ChartSeriesWaterfallPropsBasic } from '@dxtmisha/constructor/ChartSeriesWaterfall';
/** Available values for waterfall chart properties. @keywords waterfall chart props values barStyle palette */
export declare const propsValues: {
    barStyle: string[];
    palette: string[];
};
/** Token properties for waterfall chart. @keywords waterfall chart tokens barStyle coloredLabel palette */
type PropsToken = {
    barStyle?: 'filled' | 'tinted' | 'gradient';
    coloredLabel?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Properties for the waterfall chart series component. @keywords waterfall chart series props */
export type ChartSeriesWaterfallProps = ChartSeriesWaterfallPropsBasic & PropsToken;
/** Default values for waterfall chart properties. @keywords waterfall chart defaults */
export declare const defaults: Record<never, never>;