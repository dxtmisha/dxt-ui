// md5:e42fde91a9b12853a1a1f9d2f1dfa763 true
import type { ConstrBind } from '@dxtmisha/functional';
export type ChartComponentInclude = {
    chart?: object;
};
export type ChartPropsInclude<Chart extends ChartPropsBasic = ChartPropsBasic> = {
    chartAttrs?: ConstrBind<Chart>;
};