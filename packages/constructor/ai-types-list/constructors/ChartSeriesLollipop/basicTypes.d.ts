// md5:220196b6ac73b1e13bdf25191754b5f6 true
import type { ConstrBind } from '@dxtmisha/functional';
/** Component inclusion contract for ChartSeriesLollipop. @keywords ChartSeriesLollipop component include contract */
export type ChartSeriesLollipopComponentInclude = {
    chartSeriesLollipop?: object;
};
/** Props inclusion contract for forwarding attributes to ChartSeriesLollipop. @keywords ChartSeriesLollipop props include attrs forwarding */
export type ChartSeriesLollipopPropsInclude<ChartSeriesLollipop extends ChartSeriesLollipopPropsBasic = ChartSeriesLollipopPropsBasic> = {
    chartSeriesLollipopAttrs?: ConstrBind<ChartSeriesLollipop>;
};
/** Computed geometry for a lollipop or dumbbell item. @keywords lollipop dumbbell geometry item stem marker coordinates */
export type ChartSeriesLollipopItem = {
    key: string;
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    percentX: `${number}%`;
    percentY: `${number}%`;
    percentStartX: `${number}%`;
    percentStartY: `${number}%`;
    /** Visible stem segment exists outside endpoint markers. */
    hasStem: boolean;
    /** Second marker drawn at start coordinate (dumbbell range). */
    isDumbbell: boolean;
    /** Scalar vertical endpoint lies below baseline. */
    isNegative: boolean;
    sizePx: `${number}px`;
    label: string;
    /** Item is currently focused. */
    isFocus: boolean;
    /** Explicit label visibility override. */
    showLabel?: boolean;
    /** Optional individual item palette override. */
    palette?: string;
};
/** Computed value label item for ChartSeriesLollipop. @keywords value label lollipop percent coordinates priority */
export type ChartSeriesLollipopLabelItem = {
    key: string;
    label: string;
    percentX: `${number}%`;
    percentY: `${number}%`;
    /** Marker diameter CSS px for offset calculation. */
    sizePx: `${number}px`;
    /** Label placed below a negative vertical endpoint. */
    isNegative: boolean;
    /** Label has overlap priority. */
    priority: boolean;
    /** Optional individual item palette override. */
    palette?: string;
};