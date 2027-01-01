// md5:d8c44e597d9fbe441d28329f05fef76c true
import { type ChartSeriesBoxplotPropsBasic } from '@dxtmisha/constructor/ChartSeriesBoxplot';
/** Allowed token values for boxStyle and palette.
 * @keywords props values boxStyle palette tokens
 */
export declare const propsValues: {
    boxStyle: string[];
    palette: string[];
};
type PropsToken = {
    boxStyle?: 'tinted' | 'filled' | 'outlined';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Props for ChartSeriesBoxplot, extending base props with token overrides.
 * @keywords ChartSeriesBoxplot props component
 */
export type ChartSeriesBoxplotProps = ChartSeriesBoxplotPropsBasic & PropsToken;
/** Default values for ChartSeriesBoxplot props.
 * @keywords defaults ChartSeriesBoxplot
 */
export declare const defaults: Record<never, never>;