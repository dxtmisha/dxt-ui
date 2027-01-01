// md5:c16a82cf2e54bf56d37585f890e50529 true
import type { ConstrBind } from '@dxtmisha/functional';

/** Contract for including the ChartSeriesHeatmap component. @keywords heatmap component include */
export type ChartSeriesHeatmapComponentInclude = {
    /** ChartSeriesHeatmap sub-component. */
    chartSeriesHeatmap?: object;
};

/** Contract for forwarding attributes to ChartSeriesHeatmap. @keywords heatmap props include */
export type ChartSeriesHeatmapPropsInclude<ChartSeriesHeatmap extends ChartSeriesHeatmapPropsBasic = ChartSeriesHeatmapPropsBasic> = {
    /** Additional attributes passed to ChartSeriesHeatmap. */
    chartSeriesHeatmapAttrs?: ConstrBind<ChartSeriesHeatmap>;
};

/** Computed geometry and styling metadata for a rendered heatmap cell. @keywords heatmap cell geometry */
export type ChartSeriesHeatmapCellItem = {
    /** Unique VNode key. */
    key: string;
    /** SVG rectangle X coordinate. */
    x: number;
    /** SVG rectangle Y coordinate. */
    y: number;
    /** SVG rectangle width. */
    width: number;
    /** SVG rectangle height. */
    height: number;
    /** SVG corner radius. */
    radius: number;
    /** Center horizontal CSS percentage. */
    percentX: `${number}%`;
    /** Center vertical CSS percentage. */
    percentY: `${number}%`;
    /** Normalized fill opacity representing intensity. */
    fillOpacity: number;
    /** Formatted display value. */
    label: string;
    /** Whether the cell is focused. */
    isFocus: boolean;
    /** Explicit label visibility override. */
    showLabel?: boolean;
    /** Optional individual cell palette override. */
    palette?: string;
    /** Raw SVG primary-axis value for hit-testing. */
    valueByAxis: number;
};

/** Computed label descriptor rendered centered over a heatmap cell. @keywords heatmap label */
export type ChartSeriesHeatmapLabelItem = {
    /** Unique VNode key. */
    key: string;
    /** Display label text. */
    label: string;
    /** Horizontal CSS percentage. */
    percentX: `${number}%`;
    /** Vertical CSS percentage. */
    percentY: `${number}%`;
    /** Whether the label has overlap priority. */
    priority: boolean;
    /** Optional individual cell palette override. */
    palette?: string;
};