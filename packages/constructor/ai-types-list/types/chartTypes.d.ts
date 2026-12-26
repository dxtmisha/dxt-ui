// md5:e61b90149e542908baf0d976426eb7ef true
export type ChartAxisDirection = 'x' | 'y';
/** Visibility selector for grid lines or axis labels. @keywords grid line axis visibility */
export type ChartVisibilityAxis = 'all' | 'x' | 'y' | 'none';
/** Point/label display mode ('edge' = first and last only). @keywords show mode edge point label */
export type ChartShowMode = 'all' | 'edge' | 'start' | 'end' | 'none';
export type ChartSeriesType = 'bar' | 'line' | 'reference';
export type ChartLineVariant = 'explicit' | 'mute' | 'ghost' | 'onsubtle' | 'solid';
export type ChartLineSize = 'sm' | 'md' | 'lg' | 'xl';
export type ChartBarVariant = 'solid' | 'onsubtle';
export type ChartValue = number | readonly [number, number];
/** Raw data point for a chart series. @keywords data point series */
export type ChartDataPoint = {
    /** Custom display label. @keywords label */
    label?: string | number | null;
    /** X-axis value or range. @keywords x axis */
    x: ChartValue;
    /** Y-axis value or range. @keywords y axis */
    y: ChartValue;
    /** Explicit label visibility flag. @keywords show label */
    showLabel?: boolean;
};
export type ChartDataList = readonly ChartDataPoint[];
/** Custom grid line / axis tick definition. @keywords grid line axis tick */
export type ChartGridLineItem = {
    /** Unique identifier. @keywords name id */
    name: string;
    /** Primary display label. @keywords label */
    label?: string | number | null;
    /** Secondary display label. @keywords label secondary */
    labelSecondary?: string;
    /** Compact label for narrow viewports. @keywords label short compact */
    labelShort?: string;
    /** X-axis coordinate. @keywords x axis */
    x?: number;
    /** Y-axis coordinate. @keywords y axis */
    y?: number;
    /** Whether to draw the grid line. @keywords line grid */
    line?: boolean;
    /** Whether to show the axis label. @keywords show label */
    showLabel?: boolean;
};
export type ChartGridLineList = readonly ChartGridLineItem[];
/** Series definition combining data, type and visuals. @keywords series item */
export type ChartSeriesItem = {
    /** Unique series identifier. @keywords name id */
    name: string;
    /** Human-readable label. @keywords label */
    label?: string;
    /** Series data points. @keywords data points */
    data: ChartDataList;
    /** Visualization type. @keywords type */
    type?: ChartSeriesType;
    /** Primary axis direction override. @keywords direction axis */
    direction?: ChartAxisDirection;
    /** Design-system palette name. @keywords palette color */
    palette?: string;
    /** Gradient start/end palette names. @keywords palette gradient */
    paletteGradient?: readonly [string, string];
    /** Series-specific extra properties. @keywords attrs props */
    attrs?: ConstrItem;
};
export type ChartSeriesList = readonly ChartSeriesItem[];
export type ChartPoint2D = {
    /** Horizontal coordinate. @keywords x */
    x: number;
    /** Vertical coordinate. @keywords y */
    y: number;
};
/** Normalized min/max bounds of a value. @keywords min max bounds range */
export type ChartMinMax = {
    /** Whether value is a non-zero range. @keywords range min max */
    isMinMax: boolean;
    /** Lower bound. @keywords min */
    min: number;
    /** Upper bound. @keywords max */
    max: number;
};
/** Partial data input accepted by coordinate conversion. @keywords coordinate input */
export type ChartCoordinateInput = Partial<ChartDataPoint>;
/** Transformed coordinate item with raw values, SVG units, percentages and labels. @keywords coordinate computed svg percent */
export type ChartCoordinateItem<T extends ChartCoordinateInput = ChartCoordinateInput> = T & {
    /** Whether the primary axis value is a range. @keywords range min max */
    isMinMax: boolean;
    /** Whether the primary axis max value is negative. @keywords negative sign */
    isNegative: boolean;
    /** ViewBox position along the category axis. @keywords category index axis */
    indexByAxis: number;
    /** Max numeric point value on X axis. @keywords point x */
    pointX: number;
    /** Max numeric point value on Y axis. @keywords point y */
    pointY: number;
    /** Max numeric point value on primary value axis. @keywords point axis */
    pointByAxis: number;
    /** Min numeric point value on X axis. @keywords min point x */
    pointMinX: number;
    /** Min numeric point value on Y axis. @keywords min point y */
    pointMinY: number;
    /** Min numeric point value on primary value axis. @keywords min point axis */
    pointMinByAxis: number;
    /** ViewBox X coord for max value. @keywords value x svg */
    valueX: number;
    /** ViewBox Y coord for max value. @keywords value y svg */
    valueY: number;
    /** ViewBox coord along primary value axis. @keywords value axis svg */
    valueByAxis: number;
    /** ViewBox X coord for min value. @keywords min value x svg */
    valueMinX: number;
    /** ViewBox Y coord for min value. @keywords min value y svg */
    valueMinY: number;
    /** ViewBox min coord along primary value axis. @keywords min value axis svg */
    valueMinByAxis: number;
    /** CSS percentage X for max value. @keywords percent x */
    percentX: `${number}%`;
    /** CSS percentage Y for max value. @keywords percent y */
    percentY: `${number}%`;
    /** CSS percentage X for min value. @keywords percent min x */
    percentMinX: `${number}%`;
    /** CSS percentage Y for min value. @keywords percent min y */
    percentMinY: `${number}%`;
    /** Numeric percentage X for max value. @keywords percent number x */
    percentNumberX: number;
    /** Numeric percentage Y for max value. @keywords percent number y */
    percentNumberY: number;
    /** Numeric percentage X for min value. @keywords percent number min x */
    percentNumberMinX: number;
    /** Numeric percentage Y for min value. @keywords percent number min y */
    percentNumberMinY: number;
    /** Numeric percentage along primary value axis. @keywords percent number axis */
    percentNumberByAxis: number;
    /** Min numeric percentage along primary value axis. @keywords percent number min axis */
    percentNumberMinByAxis: number;
    /** Formatted label for X value. @keywords label x */
    labelX: string;
    /** Formatted label for Y value. @keywords label y */
    labelY: string;
    /** Effective label along primary value axis. @keywords label axis */
    labelByAxis: string;
};
export type ChartCoordinateList<T extends ChartCoordinateInput = ChartCoordinateInput> = ChartCoordinateItem<T>[];
/** Series enriched with transformed coordinate points. @keywords series coordinates */
export type ChartSeriesCoordinates<T extends ChartCoordinateInput = ChartCoordinateInput> = ChartSeriesItem & {
    /** Resolved series type. @keywords type resolved */
    resolvedType: ChartSeriesType;
    /** Variant string from series attrs. @keywords variant */
    variant?: string;
    /** Transformed coordinate points. @keywords coordinates points */
    coordinates: ChartCoordinateList<T>;
};
/** Peer point across sibling series sharing the same category coordinate. @keywords peer point sibling series */
export type ChartPeerPoint = {
    /** Series identifier. @keywords name id */
    name: string;
    /** Numeric value along primary value axis. @keywords value axis */
    value: number;
    /** Transformed coordinate point. @keywords item coordinate */
    item: ChartCoordinateItem;
};
/** Auto-generated axis tick item. @keywords tick axis label */
export type ChartTickItem = {
    /** Formatted numeric label. @keywords label */
    label: string;
    /** CSS percentage position along the axis. @keywords value percent */
    value: `${number}%`;
    /** Numeric percentage position along the axis. @keywords position number percent */
    position: number;
};
/** Active focused data point metadata. @keywords focus active point */
export type ChartFocusItem = {
    /** Focused series name. @keywords name series */
    name: string;
    /** ViewBox X coordinate of the focused point. @keywords x svg */
    x: number;
    /** ViewBox Y coordinate of the focused point. @keywords y svg */
    y: number;
    /** Point index inside its series. @keywords index */
    index: number;
};
/** Single entry rendered inside ChartTooltip. @keywords tooltip item */
export type ChartTooltipItem = {
    /** Series identifier. @keywords name id */
    name: string;
    /** Formatted value label. @keywords label value */
    label: string;
    /** Optional series title. @keywords series label */
    seriesLabel?: string;
    /** Design-system palette name. @keywords palette color */
    palette?: string;
    /** Series visual variant name. @keywords variant */
    variant?: string;
};
/** Single entry rendered inside ChartLegend. @keywords legend item */
export type ChartLegendItem = {
    /** Unique series identifier. @keywords name id */
    name: string;
    /** Display label. @keywords label */
    label: string;
    /** Design-system palette name. @keywords palette color */
    palette?: string;
    /** Series visual variant name. @keywords variant */
    variant?: string;
    /** Resolved series type. @keywords type */
    type?: ChartSeriesType;
};
/** Registration payload sent by slot-composed series to parent Chart. @keywords registration series slot */
export type ChartSeriesRegistration = {
    /** Unique series identifier. @keywords name id */
    name: string;
    /** Series display label. @keywords label */
    label?: string;
    /** Series data points. @keywords data points */
    data: ChartDataList;
    /** Visualization type. @keywords type */
    type: ChartSeriesType;
    /** Primary axis direction override. @keywords direction axis */
    direction?: ChartAxisDirection;
    /** Design-system palette name. @keywords palette color */
    palette?: string;
    /** Gradient start/end palette names. @keywords palette gradient */
    paletteGradient?: readonly [string, string];
    /** Additional series attributes. @keywords attrs props */
    attrs?: ConstrItem;
};
/** Shared size and resolution props for chart constructors. @keywords size width height factor */
export type ChartSizePropsInclude = {
    /** Explicit canvas width in pixels. @keywords width */
    width?: number;
    /** Explicit canvas height in pixels. @keywords height */
    height?: number;
    /** SVG coordinate scaling factor. @keywords factor scale */
    factor?: number;
};
/** Shared scale, padding and tick props for chart constructors. @keywords scale padding tick axis */
export type ChartScalePropsInclude = ChartSizePropsInclude & {
    /** Primary chart axis direction. @keywords direction axis */
    direction?: ChartAxisDirection;
    /** Min value along X axis. @keywords min x */
    minValueX?: number;
    /** Max value along X axis. @keywords max x */
    maxValueX?: number;
    /** Min value along Y axis. @keywords min y */
    minValueY?: number;
    /** Max value along Y axis. @keywords max y */
    maxValueY?: number;
    /** Auto-generated line count along X axis. @keywords line x */
    lineX?: number;
    /** Auto-generated line count along Y axis. @keywords line y */
    lineY?: number;
    /** Cumulative stacking mode along X axis. @keywords sum x stack */
    isSumX?: boolean;
    /** Cumulative stacking mode along Y axis. @keywords sum y stack */
    isSumY?: boolean;
    /** Custom grid lines and axis labels. @keywords grid line custom */
    gridLine?: ChartGridLineList;
    /** Horizontal padding percentage per side. @keywords padding x */
    paddingX?: number;
    /** Vertical padding percentage. @keywords padding y */
    paddingY?: number;
    /** Extra top padding percentage. @keywords padding top */
    paddingTop?: number;
};
/** Reactive context provided by master Chart to sub-constructors via provide/inject. @keywords context provide inject chart */
export type ChartContext = {
    /** Primary axis direction. @keywords direction axis */
    getDirection(): ChartAxisDirection;
    /** Grid line visibility mode. @keywords direction line visibility */
    getDirectionLine(): ChartVisibilityAxis;
    /** Whether the lower baseline border is visible. @keywords baseline lower border */
    isDirectionLineLower(): boolean;
    /** Whether grid lines use dashed stroke. @keywords dash dashed stroke */
    isDasharray(): boolean;
    /** Whether interactions are disabled. @keywords disabled interaction */
    isDisabled(): boolean;
    /** Whether cumulative stacking mode is active. @keywords sum stack */
    isSum(): boolean;
    /** Whether tooltips are enabled. @keywords tooltip show */
    isShowTooltip(): boolean;
    /** Whether compact mode is active. @keywords compact */
    isCompact(): boolean;
    /** Scaling factor. @keywords factor scale */
    getFactor(): number;
    /** Canvas width in viewBox units. @keywords width viewbox */
    getWidth(): number;
    /** Canvas height in viewBox units. @keywords height viewbox */
    getHeight(): number;
    /** SVG viewBox string. @keywords viewbox svg */
    getViewBox(): string;
    /** Horizontal padding percentage. @keywords padding x */
    getPaddingX(): number;
    /** Total vertical padding percentage including top padding. @keywords padding y */
    getPaddingY(): number;
    /** Extra top padding percentage. @keywords padding top */
    getPaddingTop(): number;
    /** Total horizontal padding percentage string. @keywords padding size x */
    getPaddingSizeX(): `${number}%`;
    /** Total vertical padding percentage string. @keywords padding size y */
    getPaddingSizeY(): `${number}%`;
    /** Min X-axis bound. @keywords min x */
    getMinValueX(): number;
    /** Max X-axis bound. @keywords max x */
    getMaxValueX(): number;
    /** Min Y-axis bound. @keywords min y */
    getMinValueY(): number;
    /** Max Y-axis bound. @keywords max y */
    getMaxValueY(): number;
    /** Min bound along primary value axis. @keywords min axis */
    getMinValueByAxis(): number;
    /** Max bound along primary value axis. @keywords max axis */
    getMaxValueByAxis(): number;
    /** Custom grid lines definition. @keywords grid line */
    getGridLine(): ChartGridLineList | undefined;
    /** Auto-generated X-axis ticks. @keywords tick x */
    getTickListX(): ChartTickItem[];
    /** Auto-generated Y-axis ticks. @keywords tick y */
    getTickListY(): ChartTickItem[];
    /** Default point visibility mode. @keywords show point mode */
    getShowItemPoint(): ChartShowMode | undefined;
    /** Default label visibility mode. @keywords show label mode */
    getShowItemLabel(): ChartShowMode | undefined;
    /** Overcrowded point threshold. @keywords overcrowded threshold */
    getOvercrowded(): number;
    /** All series enriched with coordinates. @keywords series list */
    getSeriesList(): ChartSeriesCoordinates[];
    /** Legend entries derived from all series. @keywords legend items */
    getLegendItems(): ChartLegendItem[];
    /** Transformed coordinates for a series by name. @keywords series name coordinates */
    getSeriesByName(name: string): ChartCoordinateList;
    /** All series matching a given type. @keywords series type filter */
    getSeriesByType(type: ChartSeriesType): ChartSeriesCoordinates[];
    /** Peer points sharing the same category coordinate. @keywords peer points axis */
    getPeerPointsAtAxis(point: ChartCoordinateItem, type?: ChartSeriesType): ChartPeerPoint[];
    /** Series index within all series. @keywords series position index */
    getSeriesPosition(name: string): number;
    /** Series index within same-type series. @keywords series position type index */
    getSeriesPositionByType(type: ChartSeriesType, name: string): number;
    /** Active focus item metadata. @keywords focus active */
    getFocus(): ChartFocusItem | undefined;
    /** Active focus point index for a named series. @keywords focus index */
    getFocusIndex(name: string): number | undefined;
    /** Resolved tooltip coordinates in pixels. @keywords tooltip position */
    getTooltipPosition(): ChartPoint2D | undefined;
    /** Tooltip entries for the active focus. @keywords tooltip items */
    getTooltipItems(): ChartTooltipItem[];
    /** Converts raw data list to transformed coordinate items. @keywords to coordinates convert */
    toCoordinates<T extends ChartCoordinateInput>(list: readonly T[]): ChartCoordinateList<T>;
    /** Converts single raw data point to transformed coordinate item. @keywords to coordinate convert */
    toCoordinateItem<T extends ChartCoordinateInput>(item: T): ChartCoordinateItem<T>;
    /** Registers a slot-composed series with the master chart. @keywords register series */
    registerSeries(registration: ChartSeriesRegistration): void;
    /** Unregisters a previously registered series by name. @keywords unregister series */
    unregisterSeries(name: string): void;
    /** Enables DOM element hit-testing for focus. @keywords focus element hit test */
    activateFocusByElement(): void;
    /** Schedules a batched label overlap recalculation. @keywords overlap update label */
    requestOverlapUpdate(): void;
};
/** Vue injection key for shared ChartContext. @keywords inject key context */
export declare const CHART_CONTEXT_KEY: InjectionKey<ChartContext>;