// md5:13627ce169ab104d7fe2941efdac4636 true
import type { InjectionKey } from 'vue';
import type { ConstrItem } from '@dxtmisha/functional';

export type ChartAxisDirection = 'x' | 'y';
export type ChartVisibilityAxis = 'all' | 'x' | 'y' | 'none';
export type ChartVisibilityMode = 'all' | 'edge' | 'start' | 'end' | 'none';
export type ChartLineCurve = 'smooth' | 'linear' | 'step' | 'stepBefore' | 'stepAfter';
export type ChartLineStyle = 'solid' | 'dashed' | 'dotted';
export type ChartSeriesType = 'bar' | 'boxplot' | 'candlestick' | 'heatmap' | 'line' | 'lollipop' | 'range' | 'reference' | 'scatter' | 'waterfall';
export type ChartAreaStyle = 'none' | 'gradient' | 'soft' | 'tinted' | 'filled';
export type ChartRangeAreaStyle = 'tinted' | 'soft' | 'gradient' | 'filled';
export type ChartCandlestickStyle = 'filled' | 'hollow';
export type ChartBoxplotStyle = 'tinted' | 'filled' | 'outlined';
export type ChartLineSize = 'sm' | 'md' | 'lg' | 'xl';
export type ChartBarStyle = 'filled' | 'tinted' | 'gradient';
export type ChartScatterPointStyle = 'filled' | 'tinted' | 'outlined';
export type ChartScatterPointShape = 'circle' | 'square' | 'diamond' | 'triangle';
export type ChartValue = number | readonly [number, number];

/** Raw data point for a chart series (supports line/scatter/bar/OHLC/boxplot/heatmap fields) */
export type ChartDataPoint = {
    /** Custom display label */
    label?: string | number | null;
    /** X-axis value, range tuple, or null gap (optional for horizontal series) */
    x?: ChartValue | null;
    /** Y-axis value, range tuple, or null gap (optional for OHLC/boxplot/waterfall totals) */
    y?: ChartValue | null;
    /** Relative bubble size weight (scatter) */
    size?: number;
    /** Intensity value (heatmap) */
    value?: number;
    /** Opening value (candlestick) */
    open?: number;
    /** Highest value (candlestick) */
    high?: number;
    /** Lowest value (candlestick) */
    low?: number;
    /** Closing value (candlestick) */
    close?: number;
    /** Lower whisker minimum (boxplot) */
    min?: number;
    /** First quartile Q1 (boxplot) */
    q1?: number;
    /** Median (boxplot) */
    median?: number;
    /** Third quartile Q3 (boxplot) */
    q3?: number;
    /** Upper whisker maximum (boxplot) */
    max?: number;
    /** Outlier points beyond whiskers (boxplot) */
    outliers?: readonly number[];
    /** Marks subtotal/final total bar anchored at baseline 0 (waterfall) */
    isTotal?: boolean;
    /** Per-point/bar palette override */
    palette?: string;
    /** Explicit visibility flag for the point label */
    showLabel?: boolean;
};

export type ChartDataList = readonly ChartDataPoint[];

/** Custom grid line and axis tick definition */
export type ChartGridLineItem = {
    /** Unique identifier */
    name: string;
    /** Primary display label */
    label?: string | number | null;
    /** Secondary display label */
    labelSecondary?: string;
    /** Compact label for narrow viewports */
    labelShort?: string;
    /** X-axis coordinate value */
    x?: number;
    /** Y-axis coordinate value */
    y?: number;
    /** Whether to draw the grid line */
    line?: boolean;
    /** Whether to display the axis label */
    showLabel?: boolean;
};

export type ChartGridLineList = readonly ChartGridLineItem[];

/** Explicit axis item override supplied directly via props */
export type ChartAxisInputItem = {
    /** Unique identifier */
    key?: string;
    /** Display label (null hides item) */
    label?: string | number | null;
    /** Compact label for narrow viewports */
    labelShort?: string;
    /** Secondary label */
    labelSecondary?: string;
    /** CSS percentage position along axis */
    position: `${number}%`;
    /** Keep item visible during overlap checks */
    priority?: boolean;
};

/** Series item definition combining data, visual type, and options */
export type ChartSeriesItem = {
    /** Unique series identifier */
    name: string;
    /** Human-readable series label */
    label?: string;
    /** Series data points */
    data: ChartDataList;
    /** Series visualization type */
    type?: ChartSeriesType;
    /** Primary axis direction override */
    direction?: ChartAxisDirection;
    /** Design-system palette name */
    palette?: string;
    /** Gradient start and end palette names */
    paletteGradient?: readonly [string, string];
    /** Additional series-specific component properties */
    attrs?: ConstrItem;
};

export type ChartSeriesList = readonly ChartSeriesItem[];

/** Two-dimensional numeric coordinate */
export type ChartPoint2D = {
    /** Horizontal coordinate */
    x: number;
    /** Vertical coordinate */
    y: number;
};

/** Normalized minimum and maximum bounds of a single value */
export type ChartMinMax = {
    /** Whether the value represents a non-zero range */
    isMinMax: boolean;
    /** Lower bound */
    min: number;
    /** Upper bound */
    max: number;
};

export type ChartCoordinateInput = Partial<ChartDataPoint>;

/** Transformed chart coordinate item with raw values, SVG coords, percentages, and labels */
export type ChartCoordinateItem<T extends ChartCoordinateInput = ChartCoordinateInput> = T & {
    /** Whether the point represents a null data gap */
    isNull: boolean;
    /** Whether the primary axis value is a range */
    isMinMax: boolean;
    /** Whether the primary axis max value is negative */
    isNegative: boolean;
    /** ViewBox position along the category axis */
    indexByAxis: number;
    /** Max numeric X value */
    pointX: number;
    /** Max numeric Y value */
    pointY: number;
    /** Max numeric value on primary axis */
    pointByAxis: number;
    /** Min numeric X value */
    pointMinX: number;
    /** Min numeric Y value */
    pointMinY: number;
    /** Min numeric value on primary axis */
    pointMinByAxis: number;
    /** ViewBox X coordinate for max value */
    valueX: number;
    /** ViewBox Y coordinate for max value */
    valueY: number;
    /** ViewBox coordinate on primary axis */
    valueByAxis: number;
    /** ViewBox X coordinate for min value */
    valueMinX: number;
    /** ViewBox Y coordinate for min value */
    valueMinY: number;
    /** ViewBox min coordinate on primary axis */
    valueMinByAxis: number;
    /** CSS percentage X for max value */
    percentX: `${number}%`;
    /** CSS percentage Y for max value */
    percentY: `${number}%`;
    /** CSS percentage X for min value */
    percentMinX: `${number}%`;
    /** CSS percentage Y for min value */
    percentMinY: `${number}%`;
    /** Numeric percentage X for max value */
    percentNumberX: number;
    /** Numeric percentage Y for max value */
    percentNumberY: number;
    /** Numeric percentage X for min value */
    percentNumberMinX: number;
    /** Numeric percentage Y for min value */
    percentNumberMinY: number;
    /** Numeric percentage on primary axis */
    percentNumberByAxis: number;
    /** Min numeric percentage on primary axis */
    percentNumberMinByAxis: number;
    /** Formatted X value label */
    labelX: string;
    /** Formatted Y value label */
    labelY: string;
    /** Effective primary axis label */
    labelByAxis: string;
};

export type ChartCoordinateList<T extends ChartCoordinateInput = ChartCoordinateInput> = ChartCoordinateItem<T>[];

/** Series enriched with transformed coordinate points */
export type ChartSeriesCoordinates<T extends ChartCoordinateInput = ChartCoordinateInput> = ChartSeriesItem & {
    /** Resolved series type */
    resolvedType: ChartSeriesType;
    /** Transformed coordinate points */
    coordinates: ChartCoordinateList<T>;
};

/** Matching point across sibling series sharing the same category coordinate */
export type ChartPeerPoint = {
    /** Series identifier */
    name: string;
    /** Numeric value on primary axis */
    value: number;
    /** Transformed coordinate point */
    item: ChartCoordinateItem;
};

/** Auto-generated axis tick item */
export type ChartTickItem = {
    /** Formatted numeric label */
    label: string;
    /** CSS percentage position along axis */
    value: `${number}%`;
    /** Numeric percentage position along axis */
    position: number;
};

/** Active focused data point metadata */
export type ChartFocusItem = {
    /** Name of the focused series */
    name: string;
    /** ViewBox X coordinate of the focused point */
    x: number;
    /** ViewBox Y coordinate of the focused point */
    y: number;
    /** Index of the focused point within its series */
    index: number;
};

/** Single entry rendered inside ChartTooltip */
export type ChartTooltipItem = {
    /** Series identifier */
    name: string;
    /** Formatted value label */
    label: string;
    /** Optional series title */
    seriesLabel?: string;
    /** Design-system palette name */
    palette?: string;
};

/** Single entry rendered inside ChartLegend */
export type ChartLegendItem = {
    /** Unique series identifier */
    name: string;
    /** Display label */
    label: string;
    /** Design-system palette name */
    palette?: string;
    /** Resolved series type */
    type?: ChartSeriesType;
};

/** Registration payload sent by slot-composed series to parent Chart */
export type ChartSeriesRegistration = {
    /** Unique series identifier */
    name: string;
    /** Series display label */
    label?: string;
    /** Series data points */
    data: ChartDataList;
    /** Visualization type */
    type: ChartSeriesType;
    /** Primary axis direction override */
    direction?: ChartAxisDirection;
    /** Design-system palette name */
    palette?: string;
    /** Gradient start and end palette names */
    paletteGradient?: readonly [string, string];
    /** Additional series attributes */
    attrs?: ConstrItem;
};

/** Shared size and resolution properties accepted by chart constructors */
export type ChartSizePropsInclude = {
    /** Explicit canvas width in pixels */
    width?: number;
    /** Explicit canvas height in pixels */
    height?: number;
    /** Resolution multiplier controlling SVG coordinate density */
    resolution?: number;
};

/** Shared scale, padding, and tick properties accepted by chart constructors */
export type ChartScalePropsInclude = ChartSizePropsInclude & {
    /** Primary chart axis direction */
    direction?: ChartAxisDirection;
    /** Minimum value along X axis */
    minX?: number;
    /** Maximum value along X axis */
    maxX?: number;
    /** Minimum value along Y axis */
    minY?: number;
    /** Maximum value along Y axis */
    maxY?: number;
    /** Number of auto-generated ticks along X axis */
    tickCountX?: number;
    /** Number of auto-generated ticks along Y axis */
    tickCountY?: number;
    /** Rounding step for tick labels (default 0.1; 0 disables) */
    tickRounding?: number;
    /** Cumulative stacking mode along X axis */
    stackedX?: boolean;
    /** Cumulative stacking mode along Y axis */
    stackedY?: boolean;
    /** Custom grid lines and axis labels */
    gridLines?: ChartGridLineList;
    /** Horizontal padding percentage per side */
    paddingX?: number;
    /** Vertical/bottom padding percentage */
    paddingY?: number;
    /** Extra top padding percentage */
    paddingTop?: number;
    /** Max points per series after lazy downsampling (LTTB/Min–Max/OHLC, enabled at >= 2) */
    maxPoints?: number;
};

/** Reactive context provided by master Chart to descendant sub-constructors via provide/inject */
export type ChartContext = {
    /** Primary chart axis direction getter */
    getDirection(): ChartAxisDirection;
    /** Grid line visibility getter */
    getGridVisibility(): ChartVisibilityAxis;
    /** Whether the lower baseline border is visible */
    isBaseline(): boolean;
    /** Grid line stroke style */
    getGridLineStyle(): ChartLineStyle;
    /** Whether chart interactions are disabled */
    isDisabled(): boolean;
    /** Whether cumulative stacking mode is active */
    isStacked(): boolean;
    /** Whether tooltips are enabled */
    isShowTooltip(): boolean;
    /** Whether chart uses compact mode */
    isCompact(): boolean;
    /** Resolution multiplier getter */
    getResolution(): number;
    /** Canvas width in viewBox units */
    getWidth(): number;
    /** Canvas height in viewBox units */
    getHeight(): number;
    /** SVG viewBox string */
    getViewBox(): string;
    /** Horizontal padding percentage */
    getPaddingX(): number;
    /** Total vertical padding percentage including top padding */
    getPaddingY(): number;
    /** Extra top padding percentage */
    getPaddingTop(): number;
    /** Total horizontal padding percentage string */
    getPaddingSizeX(): `${number}%`;
    /** Total vertical padding percentage string */
    getPaddingSizeY(): `${number}%`;
    /** Minimum X-axis bound */
    getMinX(): number;
    /** Maximum X-axis bound */
    getMaxX(): number;
    /** Minimum Y-axis bound */
    getMinY(): number;
    /** Maximum Y-axis bound */
    getMaxY(): number;
    /** Minimum bound on primary value axis */
    getMinByAxis(): number;
    /** Maximum bound on primary value axis */
    getMaxByAxis(): number;
    /** Custom grid lines definition */
    getGridLines(): ChartGridLineList | undefined;
    /** Auto-generated X-axis ticks */
    getTickListX(): ChartTickItem[];
    /** Auto-generated Y-axis ticks */
    getTickListY(): ChartTickItem[];
    /** Rounding step for axis tick labels */
    getTickRounding(): number;
    /** Default point visibility mode */
    getPointVisibility(): ChartVisibilityMode | undefined;
    /** Default label visibility mode */
    getLabelVisibility(): ChartVisibilityMode | undefined;
    /** Dense point threshold */
    getDenseThreshold(): number;
    /** Optional lazy downsampling point limit (>= 2 enables LTTB/bucket compression) */
    getMaxPoints?(): number | undefined;
    /** All series enriched with coordinates */
    getSeriesList(): ChartSeriesCoordinates[];
    /** Legend entries derived from all series */
    getLegendItems(): ChartLegendItem[];
    /** Transformed coordinates for a series by name */
    getSeriesByName(name: string): ChartCoordinateList;
    /** All series matching a given type */
    getSeriesByType(type: ChartSeriesType): ChartSeriesCoordinates[];
    /** Peer points sharing the same category coordinate */
    getPeerPointsAtAxis(point: ChartCoordinateItem, type?: ChartSeriesType): ChartPeerPoint[];
    /** Series index within all series */
    getSeriesPosition(name: string): number;
    /** Series index within same-type series */
    getSeriesPositionByType(type: ChartSeriesType, name: string): number;
    /** Active focus item metadata */
    getFocus(): ChartFocusItem | undefined;
    /** Active focus point index for a named series */
    getFocusIndex(name: string): number | undefined;
    /** Resolved tooltip coordinates in pixels */
    getTooltipPosition(): ChartPoint2D | undefined;
    /** Tooltip entries for the active focus */
    getTooltipItems(): ChartTooltipItem[];
    /** Converts raw data list to transformed coordinate items */
    toCoordinates<T extends ChartCoordinateInput>(list: readonly T[]): ChartCoordinateList<T>;
    /** Converts single raw data point to transformed coordinate item */
    toCoordinateItem<T extends ChartCoordinateInput>(item: T): ChartCoordinateItem<T>;
    /** Registers a slot-composed series with the master chart */
    registerSeries(registration: ChartSeriesRegistration): void;
    /** Unregisters a previously registered series by name */
    unregisterSeries(name: string): void;
    /** Enables DOM element hit-testing for focus (used by bar series) */
    activateFocusByElement(): void;
    /** Schedules a batched label overlap recalculation */
    requestOverlapUpdate(): void;
};

/** Vue injection key for shared ChartContext */
export declare const CHART_CONTEXT_KEY: InjectionKey<ChartContext>;