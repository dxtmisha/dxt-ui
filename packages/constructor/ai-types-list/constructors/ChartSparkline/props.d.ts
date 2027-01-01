// md5:34a81ccb85dae2c9ff96642a4e8035e6 true
type ChartSparklinePropsToken = {
    variant?: 'line' | 'area' | 'bar';
    curve?: 'smooth' | 'linear' | 'step';
    lineStyle?: 'solid' | 'dashed' | 'dotted';
    size?: 'sm' | 'md' | 'lg';
};
/** Sparkline props including data, range, size, palette and accessibility options. @keywords chart sparkline props data min max palette aria */
export type ChartSparklinePropsBasic = ClientOnlyPropsInclude & SkeletonPropsInclude & TextChartPropsInclude & {
    /** Sequence of numbers or structured points. @keywords data points */
    data?: ChartSparklineList;
    /** Explicit lower value bound. @keywords min range lower */
    min?: number;
    /** Explicit upper value bound. @keywords max range upper */
    max?: number;
    /** Maximum points after lazy LTTB downsampling; enabled when >= 2. @keywords maxPoints downsample LTTB */
    maxPoints?: number;
    /** Highlight the final point on line/area variants. @keywords endPoint highlight */
    showEndPoint?: boolean;
    /** Highlight minimum and maximum points on line/area variants. @keywords minMax highlight */
    showMinMax?: boolean;
    /** Internal SVG coordinate width. @keywords width svg */
    width?: number;
    /** Internal SVG coordinate height. @keywords height svg */
    height?: number;
    /** Design-system palette name. @keywords palette color */
    palette?: string;
    /** Accessible figure label. @keywords ariaLabel accessibility */
    ariaLabel?: string;
};
export type ChartSparklineProps = ChartSparklinePropsBasic & ChartSparklinePropsToken;
/** Default values for ChartSparkline props. @keywords defaults chart sparkline */
export declare const defaultsChartSparkline: {
    variant: string;
    curve: string;
    lineStyle: string;
    size: string;
    showEndPoint: boolean;
    showMinMax: boolean;
    width: number;
    height: number;
};