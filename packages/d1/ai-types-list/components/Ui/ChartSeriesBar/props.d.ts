// md5:1629ab88a44d3fbeece79ef9f9d1ae29 true
import { type ChartSeriesBarPropsBasic } from '@dxtmisha/constructor/ChartSeriesBar';
/** Available values for chart series bar properties. @keywords chart series bar props values palette barStyle */
export declare const propsValues: {
    barStyle: string[];
    palette: string[];
};
type PropsToken = {
    barStyle?: 'filled' | 'tinted' | 'gradient';
    coloredLabel?: boolean;
    showConnectors?: boolean;
    overlaid?: boolean;
    floating?: boolean;
    showTrack?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties for chart series bar. @keywords chart series bar props */
export type ChartSeriesBarProps = ChartSeriesBarPropsBasic & PropsToken;
/** Default values for chart series bar properties. @keywords chart series bar defaults */
export declare const defaults: Record<never, never>;
export {};