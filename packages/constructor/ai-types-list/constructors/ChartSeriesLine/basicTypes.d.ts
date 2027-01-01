// md5:de9804ecaae4a20ba0c8712ac0bbb78e true
import type { ConstrBind } from '@dxtmisha/functional';
/** Single rendered point metadata for ChartSeriesLine. @keywords chart series line point circle metadata */
export type ChartSeriesLinePointItem = {
    key: string;
    cx: number;
    cy: number;
    percentX: `${number}%`;
    percentY: `${number}%`;
    isFocus: boolean;
    isVisible: boolean;
    palette?: string;
};
/** Single rendered value label metadata for ChartSeriesLine. @keywords chart series line label value metadata */
export type ChartSeriesLineLabelItem = {
    key: string;
    label: string;
    percentX: `${number}%`;
    percentY: `${number}%`;
    priority: boolean;
    isVisible: boolean;
    palette?: string;
};
export type ChartSeriesLineComponentInclude = {
    chartSeriesLine?: object;
};
export type ChartSeriesLinePropsInclude<ChartSeriesLine extends ChartSeriesLinePropsBasic = ChartSeriesLinePropsBasic> = {
    chartSeriesLineAttrs?: ConstrBind<ChartSeriesLine>;
};