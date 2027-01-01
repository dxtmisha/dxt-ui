// md5:231856e5b99ecd3cba0b3378cb94ce8d true
import type { ConstrBind } from '@dxtmisha/functional';
/** Rendered reference line item metadata. @keywords chart reference line item metadata percent y label */
export type ChartReferenceLineItem = {
    key: string;
    percentY: `${number}%`;
    label?: string;
};
/** Component registry inclusion contract for ChartReferenceLine. @keywords chart reference line component include registry */
export type ChartReferenceLineComponentInclude = {
    chartReferenceLine?: object;
};
/** Properties inclusion contract for ChartReferenceLine. @keywords chart reference line props include attrs */
export type ChartReferenceLinePropsInclude<ChartReferenceLine extends ChartReferenceLinePropsBasic = ChartReferenceLinePropsBasic> = {
    chartReferenceLineAttrs?: ConstrBind<ChartReferenceLine>;
};