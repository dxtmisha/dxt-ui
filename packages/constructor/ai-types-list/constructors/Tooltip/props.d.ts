// md5:89978ef1732bdb51748e6b06b57c3b47 true
export type TooltipPropsToken = {
    interactive?: boolean;
    embedded?: boolean;
};
/** Base properties contract for the tooltip component. @keywords tooltip, props, options */
export type TooltipPropsBasic<Arrow extends ArrowProps = ArrowProps> = LabelProps & DescriptionProps & ArrowPropsInclude<Arrow> & {
    /** Whether the tooltip is open. */
    open?: boolean;
    /** Whether the tooltip is disabled. */
    disabled?: boolean;
    /** Whether the tooltip should always remain in the DOM. */
    inDom?: boolean;
    /** Whether to display the tooltip at the top by default. */
    top?: boolean;
    /** Indent offset from the target control element. */
    indent?: number;
    /** Delay in milliseconds before showing the tooltip. */
    delay?: number;
    /** Delay in milliseconds before hiding the tooltip. */
    delayHide?: number;
    /** Whether the tooltip window is rendered inside the current parent element. */
    embedded?: boolean;
};
export type TooltipProps = TooltipPropsBasic & TooltipPropsToken;
/** Default property values for the tooltip component. @keywords tooltip, defaults */
export declare const defaultsTooltip: {
    interactive: boolean;
    indent: number;
    delay: number;
    delayHide: number;
};