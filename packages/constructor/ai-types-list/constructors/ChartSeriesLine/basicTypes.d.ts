// md5:cd699de6aad5b2aee0ce4a1d87092d83 true
import type { ConstrBind } from '@dxtmisha/functional';
/** Single rendered point circle metadata for a chart line. @keywords chart point circle metadata coordinates */
export type ChartSeriesLinePointItem = {
    /** Stable VNode key. */
    key: string;
    /** SVG center X coordinate. */
    cx: number;
    /** SVG center Y coordinate. */
    cy: number;
    /** CSS percentage X coordinate. */
    percentX: `${number}%`;
    /** CSS percentage Y coordinate. */
    percentY: `${number}%`;
    /** Whether the point is currently focused. */
    isFocus: boolean;
    /** Whether the point is visible under showPoint mode. */
    isVisible: boolean;
};
/** Single rendered value label metadata for a chart line. @keywords chart label value metadata coordinates */
export type ChartSeriesLineLabelItem = {
    /** Stable VNode key. */
    key: string;
    /** Display label text. */
    label: string;
    /** CSS percentage X coordinate. */
    percentX: `${number}%`;
    /** CSS percentage Y coordinate. */
    percentY: `${number}%`;
    /** Whether the label is an edge priority label. */
    priority: boolean;
    /** Whether the label is visible under showLabel mode. */
    isVisible: boolean;
};
/** Component registry inclusion contract for ChartSeriesLine. @keywords chart line registry include */
export type ChartSeriesLineComponentInclude = {
    /** ChartSeriesLine component. */
    chartSeriesLine?: object;
};
/** Props inclusion contract for ChartSeriesLine. @keywords chart line props include attrs */
export type ChartSeriesLinePropsInclude<ChartSeriesLine extends ChartSeriesLinePropsBasic = ChartSeriesLinePropsBasic> = {
    /** Additional attributes passed to ChartSeriesLine. */
    chartSeriesLineAttrs?: ConstrBind<ChartSeriesLine>;
};