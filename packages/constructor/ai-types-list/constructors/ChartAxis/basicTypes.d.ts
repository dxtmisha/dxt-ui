// md5:acf2bbefc675866e789d140e4251204c true
import type { ConstrBind } from '@dxtmisha/functional';
/** Formatted axis tick/label item ready for rendering. @keywords chart axis display item tick label */
export type ChartAxisDisplayItem = {
    key: string;
    label: string;
    labelShort: string;
    labelSecondary?: string;
    position: `${number}%`;
    priority: boolean;
};
/** Explicit axis item override supplied via props. @keywords chart axis input item props */
export type ChartAxisInputItem = {
    key?: string;
    label?: string | number | null;
    labelShort?: string;
    labelSecondary?: string;
    position: `${number}%`;
    priority?: boolean;
};
/** Component registry inclusion contract for ChartAxis. @keywords chart axis component include registry */
export type ChartAxisComponentInclude = {
    chartAxis?: object;
};
/** Properties inclusion contract for ChartAxis. @keywords chart axis props include contract */
export type ChartAxisPropsInclude<ChartAxis extends ChartAxisPropsBasic = ChartAxisPropsBasic> = {
    chartAxisAttrs?: ConstrBind<ChartAxis>;
    axis?: ChartAxisDirection;
};