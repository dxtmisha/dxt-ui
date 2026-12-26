// md5:0fe53f650c65c740ae010d9090035d03 true
import { type ChartReferenceLinePropsBasic } from '@dxtmisha/constructor/ChartReferenceLine';
export declare const propsValues: {
    palette: string[];
};
type PropsToken = {
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties for the chart reference line component. @keywords chart reference line props palette tokens */
export type ChartReferenceLineProps = ChartReferenceLinePropsBasic & PropsToken;
/** Default values for the chart reference line properties. @keywords chart reference line defaults */
export declare const defaults: Record<never, never>;