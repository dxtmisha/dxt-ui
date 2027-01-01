// md5:3e4ce8dcb2016ee21c82b9e0838da052 true
import type { ConstrBind } from '@dxtmisha/functional';
/** Raw funnel stage input for ChartFunnelSimple. @keywords chart funnel stage input data */
export type ChartFunnelSimpleItem = {
    key?: string;
    label: string;
    value: number;
    valueLabel?: string;
    palette?: string;
};
/** Readonly input list for ChartFunnelSimple. @keywords chart funnel list array */
export type ChartFunnelSimpleList = readonly ChartFunnelSimpleItem[];
/** Normalized funnel stage with computed widths and conversion metrics. @keywords chart funnel stage normalized derived */
export type ChartFunnelSimpleStage = {
    key: string;
    index: number;
    label: string;
    value: number;
    formattedValue: string;
    /** Width as percentage of the maximum stage value. */
    widthPercent: `${number}%`;
    /** Percentage of the first stage value in [0..100]. */
    totalPercent: number;
    totalPercentLabel: string;
    /** Conversion percentage versus the previous stage. */
    conversionPercent?: number;
    conversionLabel?: string;
    palette?: string;
    opacityFallback?: string;
};
/** Component registration map for embedding ChartFunnelSimple. @keywords chart funnel component include registration */
export type ChartFunnelSimpleComponentInclude = {
    chartFunnelSimple?: object;
};
/** Props include contract for parents forwarding ChartFunnelSimple attributes. @keywords chart funnel props include attrs */
export type ChartFunnelSimplePropsInclude<ChartFunnelSimple extends ChartFunnelSimplePropsBasic = ChartFunnelSimplePropsBasic> = {
    chartFunnelSimpleAttrs?: ConstrBind<ChartFunnelSimple>;
};