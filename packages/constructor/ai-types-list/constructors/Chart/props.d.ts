// md5:5ce0faa14f06e73c175ec9357c621fdf true
import type { ConstrItem } from '@dxtmisha/functional';
type ChartPropsToken = {
    compact?: boolean;
    disabled?: boolean;
    directionLabel?: 'all' | 'x' | 'y' | 'none';
};
/** Basic properties for the Chart component including axis, grid, legend, reference line, series, and tooltip config. @keywords chart props basic */
export type ChartPropsBasic<ChartAxis extends ChartAxisPropsBasic = ChartAxisPropsBasic, ChartGrid extends ChartGridPropsBasic = ChartGridPropsBasic, ChartLegend extends ChartLegendPropsBasic = ChartLegendPropsBasic, ChartReferenceLine extends ChartReferenceLinePropsBasic = ChartReferenceLinePropsBasic, ChartSeriesBar extends ChartSeriesBarPropsBasic = ChartSeriesBarPropsBasic, ChartSeriesLine extends ChartSeriesLinePropsBasic = ChartSeriesLinePropsBasic, ChartTooltip extends ChartTooltipPropsBasic = ChartTooltipPropsBasic> = ChartScalePropsInclude & Omit<ChartAxisPropsInclude<ChartAxis>, 'axis'> & ChartGridPropsInclude<ChartGrid> & ChartLegendPropsInclude<ChartLegend> & ChartReferenceLinePropsInclude<ChartReferenceLine> & ChartSeriesBarPropsInclude<ChartSeriesBar> & ChartSeriesLinePropsInclude<ChartSeriesLine> & ChartTooltipPropsInclude<ChartTooltip> & {
    /** Default series type for raw data. */
    type?: ChartSeriesType;
    /** Raw point list or multi-series list. */
    data?: ChartDataList | ChartSeriesList;
    /** Grid line visibility for X and Y axes. */
    directionLine?: ChartVisibilityAxis;
    /** Show bottom baseline border. */
    directionLineLower?: boolean;
    /** Render dashed grid lines. */
    dasharray?: boolean;
    /** Display legend below the chart. */
    legend?: boolean;
    /** Default point visibility mode for child series. */
    showItemPoint?: ChartShowMode;
    /** Default label visibility mode for child series. */
    showItemLabel?: ChartShowMode;
    /** Enable interactive hover/focus tooltip. */
    showTooltip?: boolean;
    /** Aggregate sibling series points in one tooltip. */
    groupTooltip?: boolean;
    /** Point count threshold for overcrowded label hiding. */
    overcrowded?: number;
    /** Minimum pixel spacing before overlapping labels hide. */
    hideShift?: number;
    /** Accessible figure label. */
    ariaLabel?: string;
    /** Extra attributes forwarded to all data-driven series. */
    itemAttrs?: ConstrItem;
};
/** Incoming properties for the Chart component. @keywords chart props */
export type ChartProps = ChartPropsBasic & ChartPropsToken;
/** Default values for Chart component properties. @keywords chart defaults default values */
export declare const defaultsChart: {
    directionLabel: string;
    direction: string;
    directionLine: string;
    directionLineLower: boolean;
    factor: number;
    overcrowded: number;
    hideShift: number;
    lineX: number;
    lineY: number;
    paddingX: number;
    paddingY: number;
    paddingTop: number;
    showTooltip: boolean;
    groupTooltip: boolean;
    type: string;
};