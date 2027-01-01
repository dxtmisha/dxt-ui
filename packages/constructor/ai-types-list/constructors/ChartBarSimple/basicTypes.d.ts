// md5:346e01bca880c4c3dbef681bc4c455ea true
import type { ConstrBind } from '@dxtmisha/functional';
/** Raw data item for ChartBarSimple. */
export type ChartBarSimpleItem = {
    /** Display category label. */
    label?: string;
    /** Custom formatted value label. */
    valueLabel?: string;
    /** Numeric bar value. */
    value: number;
    /** Design-system palette name. */
    palette?: string;
};
/** Processed bar item with computed percent size and formatted value. */
export type ChartBarSimpleFormattedItem = ChartBarSimpleItem & {
    /** Stable VNode key. */
    key: string;
    /** Formatted display value. */
    formattedValue: string;
    /** Relative bar size percentage (height vertical, width horizontal). */
    percent: `${number}%`;
    /** Whether item represents collapsed overflow (+N). */
    isOverflow: boolean;
};
/** Array of raw ChartBarSimple items. */
export type ChartBarSimpleList = readonly ChartBarSimpleItem[];
/** Component registry inclusion contract for ChartBarSimple. */
export type ChartBarSimpleComponentInclude = {
    /** ChartBarSimple component. */
    chartBarSimple?: object;
};
/** Properties inclusion contract for ChartBarSimple. */
export type ChartBarSimplePropsInclude<ChartBarSimple extends ChartBarSimplePropsBasic = ChartBarSimplePropsBasic> = {
    /** Additional attributes passed to ChartBarSimple. */
    chartBarSimpleAttrs?: ConstrBind<ChartBarSimple>;
};