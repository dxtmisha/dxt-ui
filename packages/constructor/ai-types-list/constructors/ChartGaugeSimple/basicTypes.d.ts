// md5:109773270573dc2403123a80f9c14654 true
/** Single ring input for ChartGaugeSimple gauge or multi-ring radial bar. @keywords gauge ring item input chart */
export type ChartGaugeSimpleItem = {
    /** Stable identifier. */
    key?: string;
    /** Display label. */
    label: string;
    /** Current value. */
    value: number;
    /** Min scale bound, defaults to component `min` or 0. */
    min?: number;
    /** Max scale bound, defaults to component `max` or 100. */
    max?: number;
    /** Target marker value along the arc. */
    target?: number;
    /** Design-system palette name. */
    palette?: string;
    /** Unit suffix, e.g. `%` or `ms`. */
    unit?: string;
};
/** Readonly list of radial ring inputs. @keywords list rings gauge */
export type ChartGaugeSimpleList = readonly ChartGaugeSimpleItem[];
/** Computed SVG geometry and formatted metadata for a gauge ring. @keywords ring geometry svg gauge computed */
export type ChartGaugeSimpleRing = {
    /** VNode key. */
    key: string;
    /** Zero-based ring index. */
    index: number;
    /** Display label. */
    label: string;
    /** Raw value. */
    value: number;
    /** Normalized progress ratio in [0..1]. */
    ratio: number;
    /** Percentage in [0..100]. */
    percent: number;
    /** Formatted value with optional unit. */
    formattedValue: string;
    /** Formatted percentage string. */
    percentLabel: string;
    /** Resolved palette name. */
    palette?: string;
    /** Tonal fallback opacity when palette is omitted. */
    opacityFallback?: string;
    /** Stroke radius. */
    radius: number;
    /** Stroke thickness. */
    strokeWidth: number;
    /** Background track arc SVG path. */
    trackPath: string;
    /** Filled value arc SVG path. */
    valuePath: string;
    /** Target marker line `[x1, y1, x2, y2]`. */
    targetLine?: readonly [number, number, number, number];
    /** Original input item. */
    raw: ChartGaugeSimpleItem;
};
/** Props for the `#center` slot. @keywords slot center props gauge */
export type ChartGaugeSimpleCenterSlotProps = {
    /** Active hovered/selected or primary ring. */
    activeRing: ChartGaugeSimpleRing | undefined;
    /** Primary display value. */
    valueText: string;
    /** Secondary label. */
    labelText: string | undefined;
};
/** Props for the `#legend` slot. @keywords slot legend props gauge */
export type ChartGaugeSimpleLegendSlotProps = {
    /** Computed rings. */
    rings: ChartGaugeSimpleRing[];
    /** Currently active ring index. */
    activeIndex: number | undefined;
    /** Selects a ring programmatically. */
    selectRing: (index: number) => void;
};