// md5:bb5145729e010150d273952651036349 true
import type { ConstrBind } from '@dxtmisha/functional';

/** Rendered guideline item metadata @keywords chart reference line rendered item metadata percentY label */
export type ChartReferenceLineRenderedItem = {
    /** Stable VNode key @keywords vnode key stable identifier */
    key: string;
    /** CSS percentage position along the Y axis @keywords y axis percent position */
    percentY: `${number}%`;
    /** Optional display label @keywords display label text */
    label?: string;
};

export type ChartReferenceLineComponentInclude = {
    /** ChartReferenceLine component @keywords chart reference line component include */
    chartReferenceLine?: object;
};

/** Properties inclusion contract for ChartReferenceLine @keywords chart reference line props include contract */
export type ChartReferenceLinePropsInclude<ChartReferenceLine extends ChartReferenceLinePropsBasic = ChartReferenceLinePropsBasic> = {
    /** Additional attributes passed to ChartReferenceLine @keywords chart reference line attrs additional attributes */
    chartReferenceLineAttrs?: ConstrBind<ChartReferenceLine>;
};