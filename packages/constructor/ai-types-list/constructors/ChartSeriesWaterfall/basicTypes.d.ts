// md5:5647fc0a284cf39be1449ffd47e75c90 true
import type { ConstrBind } from '@dxtmisha/functional';
/** Component inclusion contract for ChartSeriesWaterfall. @keywords ChartSeriesWaterfall component include */
export type ChartSeriesWaterfallComponentInclude = {
    /** ChartSeriesWaterfall sub-component. */
    chartSeriesWaterfall?: object;
};
/** Props inclusion contract for forwarding attributes to ChartSeriesWaterfall. @keywords ChartSeriesWaterfall props attrs include */
export type ChartSeriesWaterfallPropsInclude<ChartSeriesWaterfall extends ChartSeriesWaterfallPropsBasic = ChartSeriesWaterfallPropsBasic> = {
    /** Additional attributes passed to ChartSeriesWaterfall. */
    chartSeriesWaterfallAttrs?: ConstrBind<ChartSeriesWaterfall>;
};
/** Semantic status of a single waterfall bar. @keywords waterfall status positive negative total */
export type ChartSeriesWaterfallStatus = 'positive' | 'negative' | 'total';
/** Computed SVG geometry for a single waterfall bar. @keywords waterfall item bar geometry svg rect */
export type ChartSeriesWaterfallItem = {
    /** Unique VNode key. */
    key: string;
    /** Semantic status (`positive` / `negative` / `total`). */
    status: ChartSeriesWaterfallStatus;
    /** SVG rectangle X. */
    x: number;
    /** SVG rectangle Y. */
    y: number;
    /** SVG rectangle width. */
    width: number;
    /** SVG rectangle height. */
    height: number;
    /** Corner radius. */
    radius: number;
    /** End coordinate along value axis in SVG units, used for connectors. */
    endValueCoord: number;
    /** Label horizontal CSS percentage. */
    percentX: `${number}%`;
    /** Label vertical CSS percentage. */
    percentY: `${number}%`;
    /** Formatted delta or total display label. */
    label: string;
    /** Whether the bar is focused. */
    isFocus: boolean;
    /** Explicit label visibility override. */
    showLabel?: boolean;
    /** Individual bar palette override. */
    palette?: string;
    /** Primary SVG axis value used for hit-testing. */
    valueByAxis: number;
};
/** Computed connector line between consecutive waterfall bars. @keywords waterfall connector line svg */
export type ChartSeriesWaterfallConnectorItem = {
    /** Unique VNode key. */
    key: string;
    /** Line start X. */
    x1: number;
    /** Line start Y. */
    y1: number;
    /** Line end X. */
    x2: number;
    /** Line end Y. */
    y2: number;
};
/** Computed value label item for ChartSeriesWaterfall. @keywords waterfall label value text */
export type ChartSeriesWaterfallLabelItem = {
    /** Unique VNode key. */
    key: string;
    /** Semantic status. */
    status: ChartSeriesWaterfallStatus;
    /** Display text. */
    label: string;
    /** Horizontal CSS percentage. */
    percentX: `${number}%`;
    /** Vertical CSS percentage. */
    percentY: `${number}%`;
    /** Whether the label has overlap priority. */
    priority: boolean;
    /** Individual palette override. */
    palette?: string;
};