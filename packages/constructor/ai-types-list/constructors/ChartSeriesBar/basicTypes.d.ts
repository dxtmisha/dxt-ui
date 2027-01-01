// md5:1dfd0e97f1b53a4d4b4e9c2cc68f88f6 true
import type { ConstrBind } from '@dxtmisha/functional';
/** Computed geometry and state metadata for a single rendered bar. @keywords chart bar geometry series item */
export type ChartSeriesBarItem = {
    /** Owning series name. */
    name: string;
    /** Stable unique bar identifier. */
    id: string;
    /** Source transformed coordinate point. */
    item: ChartCoordinateItem;
    /** CSS percentage X coordinate. */
    x: `${number}%`;
    /** CSS percentage Y coordinate. */
    y: `${number}%`;
    /** Numeric value along the primary axis. */
    value: number;
    /** CSS percentage bar length along the primary axis. */
    size: `${number}%`;
    /** Numeric bar length percentage. */
    sizeNumber: number;
    /** Clipping inset percentage for overlaid bars. */
    clip: number;
    /** Whether the bar starts the group stack. */
    isStart: boolean;
    /** Whether the bar ends the group stack. */
    isEnd: boolean;
    /** Whether the bar represents a [min, max] range. */
    isMinMax: boolean;
    /** Whether the bar represents a negative value. */
    isNegative: boolean;
    /** Whether the bar is focused. */
    isFocus: boolean;
};
export type ChartSeriesBarList = ChartSeriesBarItem[];
/** Trapezoid connector ribbon metadata between adjacent bars. @keywords chart bar connector clip-path ribbon */
export type ChartSeriesBarConnectorItem = {
    /** Stable VNode key. */
    key: string;
    /** CSS clip-path polygon. */
    clip: string;
    /** Whether the connector belongs to the starting bar. */
    isStart: boolean;
    /** Whether the connector belongs to the ending bar. */
    isEnd: boolean;
};
/** Computed value label metadata for a bar. @keywords chart bar label text visibility priority */
export type ChartSeriesBarLabelItem = {
    /** Stable VNode key. */
    key: string;
    /** Formatted label text. */
    label: string;
    /** CSS percentage X coordinate. */
    percentX: `${number}%`;
    /** CSS percentage Y coordinate. */
    percentY: `${number}%`;
    /** Whether the value is negative. */
    isNegative: boolean;
    /** Whether the label is an edge priority label. */
    priority: boolean;
    /** Whether the label is visible under the labelVisibility mode. */
    isVisible: boolean;
    /** Optional per-bar label palette override. */
    palette?: string;
};
/** Component registry inclusion contract for ChartSeriesBar. @keywords chart series bar component registry include */
export type ChartSeriesBarComponentInclude = {
    /** ChartSeriesBar component. */
    chartSeriesBar?: object;
};
/** Props inclusion contract for ChartSeriesBar. @keywords chart series bar props include attrs */
export type ChartSeriesBarPropsInclude<ChartSeriesBar extends ChartSeriesBarPropsBasic = ChartSeriesBarPropsBasic> = {
    /** Additional attributes passed to ChartSeriesBar. */
    chartSeriesBarAttrs?: ConstrBind<ChartSeriesBar>;
};