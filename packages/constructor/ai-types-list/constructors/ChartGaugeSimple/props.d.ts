// md5:9cad003927d6a920d01c10996e20d528 true
/** ChartGaugeSimple design token properties. @keywords ChartGaugeSimple tokens design shape */
type ChartGaugeSimplePropsToken = {
    shape?: 'arch' | 'semicircle' | 'circle';
    legendPosition?: 'bottom' | 'right';
    adaptive?: 'full' | 'compactAlways';
    container?: boolean;
};
/** Base properties for ChartGaugeSimple gauge chart (single gauge or multi-ring radial bars). @keywords ChartGaugeSimple gauge chart radial progress */
export type ChartGaugeSimplePropsBasic = ClientOnlyPropsInclude & SkeletonPropsInclude & TextChartPropsInclude & TextNoDataPropsInclude & {
    /** Single-gauge numeric value (used when `data` is omitted). */
    value?: number;
    /** Scale minimum bound. */
    min?: number;
    /** Scale maximum bound. */
    max?: number;
    /** Optional target marker value for single-gauge mode. */
    target?: number;
    /** Primary label for single-gauge mode. */
    label?: string;
    /** Unit suffix appended to formatted value (e.g. '%', 'ms'). */
    unit?: string;
    /** Palette override for single-gauge mode. */
    palette?: string;
    /** Multi-ring radial bar items. */
    data?: ChartGaugeSimpleList;
    /** Palette sequence cycled for rings omitting `palette`. */
    palettes?: readonly string[];
    /** Arc stroke thickness in viewBox units. */
    strokeWidth?: number;
    /** Radial gap between concentric rings in viewBox units. */
    ringGap?: number;
    /** Use rounded arc stroke caps. */
    rounded?: boolean;
    /** Display legend for multi-ring mode (defaults to true when multiple rings exist). */
    showLegend?: boolean;
    /** Display percentage instead of raw value in center when `centerValue` is omitted. */
    showPercent?: boolean;
    /** Explicit primary value override in gauge center. */
    centerValue?: string | number;
    /** Secondary label override in gauge center. */
    centerLabel?: string;
    /** Controlled active ring index. */
    activeIndex?: number;
    /** Enable pointer and keyboard ring highlighting and selection. */
    interactive?: boolean;
    /** Accessible figure label. */
    ariaLabel?: string;
};
/** Incoming properties for ChartGaugeSimple. @keywords ChartGaugeSimple props */
export type ChartGaugeSimpleProps = ChartGaugeSimplePropsBasic & ChartGaugeSimplePropsToken;
/** Default values for ChartGaugeSimple properties. @keywords ChartGaugeSimple defaults */
export declare const defaultsChartGaugeSimple: {
    shape: string;
    legendPosition: string;
    adaptive: string;
    min: number;
    max: number;
    strokeWidth: number;
    ringGap: number;
    rounded: boolean;
    showLegend: boolean;
    interactive: boolean;
};