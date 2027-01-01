// md5:9d12d44c75246e677fe5b6f75b0d0e8a true
import type { ConstrBind } from '@dxtmisha/functional';

/** Rendered scatter or bubble point descriptor. @keywords chart scatter point bubble marker focus palette */
export type ChartSeriesScatterPointItem = {
    /** Unique point key. */
    key: string;
    /** CSS percentage X coordinate. */
    percentX: `${number}%`;
    /** CSS percentage Y coordinate. */
    percentY: `${number}%`;
    /** Computed marker diameter in pixels. */
    sizePx: `${number}px`;
    /** Whether the point is focused. */
    isFocus: boolean;
    /** Optional individual marker palette override. */
    palette?: string;
};

/** Linear regression trend line endpoints in percentage coordinates. @keywords chart scatter trend line regression */
export type ChartSeriesScatterTrendLine = {
    /** Start X percentage. */
    x1: `${number}%`;
    /** Start Y percentage. */
    y1: `${number}%`;
    /** End X percentage. */
    x2: `${number}%`;
    /** End Y percentage. */
    y2: `${number}%`;
};

/** Positioned scatter point label descriptor. @keywords chart scatter label point text priority palette */
export type ChartSeriesScatterLabelItem = {
    /** Unique label key. */
    key: string;
    /** Formatted label text. */
    label: string;
    /** CSS percentage X coordinate. */
    percentX: `${number}%`;
    /** CSS percentage Y coordinate. */
    percentY: `${number}%`;
    /** Marker diameter in pixels for label clearance offset. */
    sizePx: `${number}px`;
    /** Whether this label stays visible under dense overlap checks. */
    priority: boolean;
    /** Optional individual label palette override. */
    palette?: string;
};

/** Component registration map for embedding ChartSeriesScatter. @keywords chart scatter component include registration */
export type ChartSeriesScatterComponentInclude = {
    /** ChartSeriesScatter component reference. */
    chartSeriesScatter?: object;
};

/** Props inclusion contract for parents forwarding ChartSeriesScatter attributes. @keywords chart scatter props include attrs forwarding */
export type ChartSeriesScatterPropsInclude<ChartSeriesScatter extends ChartSeriesScatterPropsBasic = ChartSeriesScatterPropsBasic> = {
    /** Additional attributes forwarded to ChartSeriesScatter. */
    chartSeriesScatterAttrs?: ConstrBind<ChartSeriesScatter>;
};