// md5:0ee872afd77ea9dd4589bcc317fe7209 true
type ChartTooltipPropsToken = {};
/** Basic properties of the ChartTooltip component @keywords chart tooltip props basic */
export type ChartTooltipPropsBasic = {
    /** Explicit tooltip entries overriding injected context items @keywords items entries data */
    items?: readonly ChartTooltipItem[];
    /** Explicit horizontal position in pixels @keywords x position horizontal */
    x?: number;
    /** Explicit vertical position in pixels @keywords y position vertical */
    y?: number;
    /** Explicit visibility override @keywords open visibility toggle */
    open?: boolean;
    /** Orientation affecting tooltip offset direction @keywords direction orientation offset */
    direction?: ChartAxisDirection;
    /** Disabled state override @keywords disabled state */
    disabled?: boolean;
};
/** Type describing incoming properties @keywords chart tooltip props incoming */
export type ChartTooltipProps = ChartTooltipPropsBasic & ChartTooltipPropsToken;
/** Default values for ChartTooltip properties @keywords defaults chart tooltip default values */
export declare const defaultsChartTooltip: {
    open: undefined;
    disabled: undefined;
};