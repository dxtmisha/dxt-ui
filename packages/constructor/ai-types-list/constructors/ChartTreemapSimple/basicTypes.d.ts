// md5:a42fe3e2b1b10c3e1fc3f466c16930e3 true
/** Single item input for ChartTreemapSimple. */
export type ChartTreemapSimpleItem = {
    /** Optional stable identifier. */
    key?: string;
    /** Display label inside the tile. */
    label: string;
    /** Positive numeric value proportional to tile area. */
    value: number;
    /** Optional parent group label. */
    group?: string;
    /** Optional design-system palette name. */
    palette?: string;
    /** Optional unit suffix appended to formatted value. */
    unit?: string;
};
/** Input list of treemap items. */
export type ChartTreemapSimpleList = readonly ChartTreemapSimpleItem[];
/** Computed squarified tile layout item. @keywords treemap tile layout percent */
export type ChartTreemapSimpleTile = {
    /** Unique VNode key. */
    key: string;
    /** Zero-based sorted tile index. */
    index: number;
    /** Display label. */
    label: string;
    /** Optional group name. */
    group?: string;
    /** Raw numeric value. */
    value: number;
    /** Share of total in [0..100]. */
    percent: number;
    /** Formatted numeric value. */
    formattedValue: string;
    /** Formatted percentage string. */
    percentLabel: string;
    /** Left position in CSS percent. */
    xPercent: `${number}%`;
    /** Top position in CSS percent. */
    yPercent: `${number}%`;
    /** Width in CSS percent. */
    widthPercent: `${number}%`;
    /** Height in CSS percent. */
    heightPercent: `${number}%`;
    /** Whether the tile is small enough to hide secondary text. */
    isCompactTile: boolean;
    /** Whether the tile is too small to display any legible visible text. */
    isMinimalTile: boolean;
    /** Resolved palette name. */
    palette?: string;
    /** Fallback tonal opacity when palette is omitted. */
    opacityFallback?: string;
    /** Original input item. */
    raw: ChartTreemapSimpleItem;
};
/** Slot props passed to `#tile` slot. @keywords treemap slot props tile */
export type ChartTreemapSimpleTileSlotProps = {
    /** Computed tile metadata. */
    tile: ChartTreemapSimpleTile;
    /** Whether the tile is currently active. */
    isActive: boolean;
};