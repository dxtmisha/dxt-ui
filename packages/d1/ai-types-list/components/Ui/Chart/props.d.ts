// md5:58418d51ad08c2ca9eedff99cdbe9cc0 true
import { type ChartPropsBasic } from '@dxtmisha/constructor/Chart';
export declare const propsValues: {
    directionLabel: string[];
};
type PropsToken = {
    compact?: boolean;
    disabled?: boolean;
    directionLabel?: 'all' | 'x' | 'y' | 'none';
};
/** Chart component properties combining base chart props with compact, disabled, and directionLabel token options. @keywords chart props properties direction label */
export type ChartProps = ChartPropsBasic<ChartAxisProps, ChartGridProps, ChartLegendProps, ChartReferenceLineProps, ChartSeriesBarProps, ChartSeriesLineProps, ChartTooltipProps> & PropsToken;
/** Default chart property values. @keywords chart defaults properties */
export declare const defaults: Record<never, never>;