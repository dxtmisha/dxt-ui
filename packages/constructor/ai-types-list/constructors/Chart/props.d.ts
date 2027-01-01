// md5:2858cbc1ba1f88c2721f3908db707c3b true
import type { ConstrItem } from '@dxtmisha/functional';
type ChartPropsToken = {
    compact?: boolean;
    disabled?: boolean;
    auto?: boolean;
    axisVisibility?: 'all' | 'x' | 'y' | 'none';
};
/** Basic properties of the main Chart component. @keywords chart props basic options */
export type ChartPropsBasic<ChartAxis extends ChartAxisPropsBasic = ChartAxisPropsBasic, ChartGrid extends ChartGridPropsBasic = ChartGridPropsBasic, ChartLegend extends ChartLegendPropsBasic = ChartLegendPropsBasic, ChartReferenceLine extends ChartReferenceLinePropsBasic = ChartReferenceLinePropsBasic, ChartSeriesBar extends ChartSeriesBarPropsBasic = ChartSeriesBarPropsBasic, ChartSeriesLine extends ChartSeriesLinePropsBasic = ChartSeriesLinePropsBasic, ChartTooltip extends ChartTooltipPropsBasic = ChartTooltipPropsBasic, ChartSeriesScatter extends ChartSeriesScatterPropsBasic = ChartSeriesScatterPropsBasic, ChartSeriesRange extends ChartSeriesRangePropsBasic = ChartSeriesRangePropsBasic, ChartSeriesHeatmap extends ChartSeriesHeatmapPropsBasic = ChartSeriesHeatmapPropsBasic, ChartSeriesLollipop extends ChartSeriesLollipopPropsBasic = ChartSeriesLollipopPropsBasic, ChartSeriesCandlestick extends ChartSeriesCandlestickPropsBasic = ChartSeriesCandlestickPropsBasic, ChartSeriesBoxplot extends ChartSeriesBoxplotPropsBasic = ChartSeriesBoxplotPropsBasic, ChartSeriesWaterfall extends ChartSeriesWaterfallPropsBasic = ChartSeriesWaterfallPropsBasic> = ChartScalePropsInclude & ClientOnlyPropsInclude & SkeletonPropsInclude & TextChartPropsInclude & TextNoDataPropsInclude & ChartAxisPropsInclude<ChartAxis> & ChartGridPropsInclude<ChartGrid> & ChartLegendPropsInclude<ChartLegend> & ChartReferenceLinePropsInclude<ChartReferenceLine> & ChartSeriesBarPropsInclude<ChartSeriesBar> & ChartSeriesBoxplotPropsInclude<ChartSeriesBoxplot> & ChartSeriesCandlestickPropsInclude<ChartSeriesCandlestick> & ChartSeriesHeatmapPropsInclude<ChartSeriesHeatmap> & ChartSeriesLinePropsInclude<ChartSeriesLine> & ChartSeriesLollipopPropsInclude<ChartSeriesLollipop> & ChartSeriesRangePropsInclude<ChartSeriesRange> & ChartSeriesScatterPropsInclude<ChartSeriesScatter> & ChartSeriesWaterfallPropsInclude<ChartSeriesWaterfall> & ChartTooltipPropsInclude<ChartTooltip> & {
    /** Default series type when rendering raw ChartDataList. @keywords series type default */
    type?: ChartSeriesType;
    /** Raw point list or multi-series list. @keywords data points series */
    data?: ChartDataList | ChartSeriesList;
    /** Grid line visibility across X and Y axes. @keywords grid visibility axis */
    gridVisibility?: ChartVisibilityAxis;
    /** Show bottom baseline border. @keywords baseline border grid */
    showBaseline?: boolean;
    /** Grid line stroke style. @keywords grid line style stroke */
    gridLineStyle?: ChartLineStyle;
    /** Display legend below chart. @keywords legend show */
    showLegend?: boolean;
    /** Default point visibility mode for child series. @keywords point visibility mode */
    pointVisibility?: ChartVisibilityMode;
    /** Default label visibility mode for child series. @keywords label visibility mode */
    labelVisibility?: ChartVisibilityMode;
    /** Enable interactive hover/focus tooltip. @keywords tooltip hover focus */
    showTooltip?: boolean;
    /** Aggregate sibling series points in a single tooltip. @keywords tooltip group aggregate */
    groupTooltip?: boolean;
    /** Point count threshold triggering dense label hiding. @keywords dense threshold labels */
    denseThreshold?: number;
    /** Minimum spacing in pixels before overlapping labels hide. @keywords label collision gap spacing */
    labelCollisionGap?: number;
    /** Accessible figure label. @keywords aria label accessibility */
    ariaLabel?: string;
    /** Extra attributes forwarded to all data-driven series components. @keywords series attrs attributes */
    seriesAttrs?: ConstrItem;
};
/** Incoming Chart properties. @keywords chart props incoming */
export type ChartProps = ChartPropsBasic & ChartPropsToken;
/** Default Chart property values. @keywords chart defaults values */
export declare const defaultsChart: {
    axisVisibility: string;
    direction: string;
    gridVisibility: string;
    gridLineStyle: string;
    showBaseline: boolean;
    resolution: number;
    denseThreshold: number;
    labelCollisionGap: number;
    tickCountX: number;
    tickCountY: number;
    tickRounding: number;
    paddingX: number;
    paddingY: number;
    paddingTop: number;
    showTooltip: boolean;
    groupTooltip: boolean;
    type: string;
};