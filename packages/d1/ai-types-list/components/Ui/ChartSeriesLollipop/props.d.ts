// md5:60d9e3206b6c74a2e2bf4b7b94bed899 true
import { type ChartSeriesLollipopPropsBasic } from '@dxtmisha/constructor/ChartSeriesLollipop';
/** Available values for lollipop chart series properties. @keywords chart series lollipop props values palette pointStyle */
export declare const propsValues: {
    pointStyle: string[];
    palette: string[];
};
type PropsToken = {
    pointStyle?: 'filled' | 'tinted' | 'outlined';
    coloredLabel?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties for lollipop chart series. @keywords chart series lollipop props token */
export type ChartSeriesLollipopProps = ChartSeriesLollipopPropsBasic & PropsToken;
/** Default values for lollipop chart series properties. @keywords chart series lollipop defaults */
export declare const defaults: Record<never, never>;