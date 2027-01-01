// md5:45147d9c65a4e8707d9f94f24d2262be true
import type { ConstrBind } from '@dxtmisha/functional';
/** Single formatted axis tick/label item ready for rendering @keywords chartAxis axis tick label */
export type ChartAxisItem = {
    key: string;
    label: string;
    labelShort: string;
    labelSecondary?: string;
    /** CSS percentage position along the axis @keywords position percent axis */
    position: `${number}%`;
    /** High-priority label preserved during overlap collision detection @keywords priority collision label */
    priority: boolean;
};
/** Component registry inclusion contract for ChartAxis @keywords chartAxis registry include */
export type ChartAxisComponentInclude = {
    /** ChartAxis component instance @keywords chartAxis component */
    chartAxis?: object;
};
/** Properties inclusion contract for ChartAxis @keywords chartAxis props include */
export type ChartAxisPropsInclude<ChartAxis extends ChartAxisPropsBasic = ChartAxisPropsBasic> = {
    /** Additional attributes passed to ChartAxis @keywords chartAxis attrs */
    chartAxisAttrs?: ConstrBind<ChartAxis>;
};