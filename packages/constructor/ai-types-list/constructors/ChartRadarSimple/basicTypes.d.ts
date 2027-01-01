// md5:94c9b6f415b4d69098eb5170da0b3459 true
/** Single polar axis definition. @keywords radar polar axis */
export type ChartRadarSimpleAxis = {
    /** Stable axis identifier. */
    key?: string;
    /** Axis label rendered outside the vertex. */
    label: string;
    /** Optional per-axis maximum scale. */
    max?: number;
};
/** Single radar data series polygon. @keywords radar series polygon */
export type ChartRadarSimpleSeries = {
    /** Unique series identifier. */
    name: string;
    /** Legend display label. */
    label?: string;
    /** Numeric values aligned with `axes` by index. */
    values: readonly number[];
    /** Optional design-system palette name. */
    palette?: string;
};
/** Computed axis spoke and label geometry. @keywords radar axis geometry */
export type ChartRadarSimpleAxisGeometry = {
    /** Unique VNode key. */
    key: string;
    /** Display axis label. */
    label: string;
    /** Outer spoke X coordinate. */
    spokeX: number;
    /** Outer spoke Y coordinate. */
    spokeY: number;
    /** Outer label X coordinate. */
    labelX: number;
    /** Outer label Y coordinate. */
    labelY: number;
    /** SVG text-anchor alignment. */
    textAnchor: 'start' | 'middle' | 'end';
    /** SVG dominant-baseline alignment. */
    dominantBaseline: 'auto' | 'central' | 'hanging';
};
/** Computed radar series vertex. @keywords radar point vertex geometry */
export type ChartRadarSimplePointGeometry = {
    /** Unique VNode key. */
    key: string;
    /** Vertex X coordinate. */
    x: number;
    /** Vertex Y coordinate. */
    y: number;
    /** Raw numeric value. */
    value: number;
    /** Axis label. */
    axisLabel: string;
};
/** Computed radar series polygon geometry. @keywords radar series geometry polygon */
export type ChartRadarSimpleSeriesGeometry = {
    /** Unique VNode key. */
    key: string;
    /** Zero-based series index. */
    index: number;
    /** Series identifier. */
    name: string;
    /** Display label. */
    label: string;
    /** Resolved palette name. */
    palette?: string;
    /** Fallback opacity when no palette is set. */
    opacityFallback?: string;
    /** SVG `points` string for the polygon. */
    polygonPoints: string;
    /** Vertex dot coordinates. */
    points: ChartRadarSimplePointGeometry[];
    /** Original input series. */
    raw: ChartRadarSimpleSeries;
};
/** Legend slot props. @keywords radar legend slot */
export type ChartRadarSimpleLegendSlotProps = {
    /** Computed radar series geometries. */
    seriesList: ChartRadarSimpleSeriesGeometry[];
    /** Currently active series index. */
    activeIndex: number | undefined;
    /** Selects a series programmatically. */
    selectSeries: (index: number) => void;
};