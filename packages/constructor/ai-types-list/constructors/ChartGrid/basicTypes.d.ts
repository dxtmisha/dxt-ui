// md5:cd67af7ceb11fc5acfa6d587f1471f17 true
import type { ConstrBind } from '@dxtmisha/functional';
/** Rendered SVG grid line definition. @keywords chart grid svg line coordinate */
export type ChartGridLine = {
    key: string;
    x1: `${number}%`;
    x2: `${number}%`;
    y1: `${number}%`;
    y2: `${number}%`;
};
/** Component registry inclusion contract for ChartGrid. @keywords chart grid registry include */
export type ChartGridComponentInclude = {
    chartGrid?: object;
};
/** Props inclusion contract for ChartGrid. @keywords chart grid props include attrs */
export type ChartGridPropsInclude<ChartGrid extends ChartGridPropsBasic = ChartGridPropsBasic> = {
    /** Additional attributes passed to ChartGrid. @keywords chart grid attrs bind */
    chartGridAttrs?: ConstrBind<ChartGrid>;
};