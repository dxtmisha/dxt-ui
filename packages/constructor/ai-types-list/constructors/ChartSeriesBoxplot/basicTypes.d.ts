// md5:f283d55c1fd3260f5d7985bca4f529f3 true
import type { ConstrBind } from '@dxtmisha/functional';

/** Component inclusion contract for ChartSeriesBoxplot. @keywords ChartSeriesBoxplot component include sub-component */
export type ChartSeriesBoxplotComponentInclude = {
    /** ChartSeriesBoxplot sub-component. */
    chartSeriesBoxplot?: object;
};
/** Props inclusion contract for forwarding attributes to ChartSeriesBoxplot. @keywords ChartSeriesBoxplot props include attrs forwarding ConstrBind */
export type ChartSeriesBoxplotPropsInclude<ChartSeriesBoxplot extends ChartSeriesBoxplotPropsBasic = ChartSeriesBoxplotPropsBasic> = {
    /** Additional attributes passed to ChartSeriesBoxplot. */
    chartSeriesBoxplotAttrs?: ConstrBind<ChartSeriesBoxplot>;
};
/** SVG coordinates of a single boxplot outlier point. @keywords boxplot outlier SVG point marker circle */
export type ChartSeriesBoxplotOutlierItem = {
    /** Unique VNode key. */
    key: string;
    /** Circle center X. */
    cx: number;
    /** Circle center Y. */
    cy: number;
    /** Circle radius. */
    r: number;
};
/** Computed SVG geometry for a single box-and-whisker item. @keywords boxplot item geometry SVG whisker IQR median box */
export type ChartSeriesBoxplotItem = {
    /** Unique VNode key. */
    key: string;
    /** Lower whisker line [x1, y1, x2, y2]. */
    lowerWhisker: readonly [number, number, number, number];
    /** Upper whisker line [x1, y1, x2, y2]. */
    upperWhisker: readonly [number, number, number, number];
    /** Lower whisker cap [x1, y1, x2, y2]. */
    lowerCap: readonly [number, number, number, number];
    /** Upper whisker cap [x1, y1, x2, y2]. */
    upperCap: readonly [number, number, number, number];
    /** IQR box X coordinate. */
    boxX: number;
    /** IQR box Y coordinate. */
    boxY: number;
    /** IQR box width. */
    boxWidth: number;
    /** IQR box height. */
    boxHeight: number;
    /** IQR box corner radius. */
    radius: number;
    /** Median line [x1, y1, x2, y2]. */
    medianLine: readonly [number, number, number, number];
    /** Outlier circle markers. */
    outliers: ChartSeriesBoxplotOutlierItem[];
    /** Whether the box is focused. */
    isFocus: boolean;
    /** Optional individual item palette override. */
    palette?: string;
    /** Primary axis coordinate value used for hit-testing. */
    valueByAxis: number;
};