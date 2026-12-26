// md5:f001f20ab496e11da46654587ed68aa4 true
/** Design token properties for ChartSeriesLine component @keywords chart series line token variant lineSize dasharray lineGhost direct */
type ChartSeriesLinePropsToken = {
    variant?: 'explicit' | 'mute' | 'ghost' | 'onsubtle' | 'solid';
    lineSize?: 'sm' | 'md' | 'lg' | 'xl';
    dasharray?: boolean;
    lineGhost?: boolean;
    direct?: boolean;
};
/** Basic properties of ChartSeriesLine component @keywords chart series line basic props name label data palette gradient showBackground showPoint showLabel focusIndex noneHeight noneShift */
export type ChartSeriesLinePropsBasic = ChartScalePropsInclude & {
    /** Unique series identifier @keywords series name identifier */
    name?: string;
    /** Human-readable series label for legend and tooltip @keywords series label legend tooltip */
    label?: string;
    /** Series data points (falls back to injected Chart series when omitted) @keywords series data points chart context */
    data?: ChartDataList;
    /** Design-system palette name @keywords palette color theme name */
    palette?: string;
    /** Start and end palette names for gradient stroke @keywords gradient palette stroke line names */
    paletteGradient?: readonly [string, string];
    /** Render gradient area fill under the line @keywords background gradient area fill */
    showBackground?: boolean;
    /** Point visibility mode @keywords point show mode visibility */
    showPoint?: ChartShowMode;
    /** Value label visibility mode @keywords label show mode value */
    showLabel?: ChartShowMode;
    /** Focused point index override @keywords focus index point override */
    focusIndex?: number;
    /** Baseline vertical/horizontal offset for empty line state @keywords none height empty baseline offset */
    noneHeight?: number;
    /** Side inset for empty line state @keywords none shift side inset empty */
    noneShift?: number;
};
/** Incoming properties of ChartSeriesLine component @keywords chart series line props properties */
export type ChartSeriesLineProps = ChartSeriesLinePropsBasic & ChartSeriesLinePropsToken;
/** Default values for ChartSeriesLine properties @keywords chart series line defaults */
export declare const defaultsChartSeriesLine: {
    variant: string;
    lineSize: string;
    isSumX: undefined;
    isSumY: undefined;
    showBackground: boolean;
    noneHeight: number;
    noneShift: number;
};