// md5:84e5ee84e8d5037e969deb911feb4cb2 true
import type { ConstrBind } from '@dxtmisha/functional';

/** Raw data item for ChartBarSimple chart. @keywords chartBarSimple item data raw */
export type ChartBarSimpleItem = {
    /** Display category label. */
    label?: string;
    /** Optional custom formatted value label. */
    labelValue?: string;
    /** Numeric bar value. */
    value: number;
    /** Optional design-system palette name. */
    palette?: string;
};

/** Processed bar item enriched with computed percent height and formatted value. @keywords chartBarSimple formatted item percent */
export type ChartBarSimpleFormattedItem = ChartBarSimpleItem & {
    /** Stable VNode key. */
    key: string;
    /** Formatted display value string. */
    labelValueFormatted: string;
    /** Relative bar height percentage string. */
    percent: `${number}%`;
    /** Whether item represents collapsed overflow items (+N). */
    isOther: boolean;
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