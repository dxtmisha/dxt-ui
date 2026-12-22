// md5:7ea470aaa74d50a32c7a388d0f9fcb9c true
type TooltipPropsToken = {
    interactive?: boolean;
    embedded?: boolean;
};
/** Base tooltip properties including label, description, arrow, visibility, timing, and positioning. @keywords tooltip props base interactive embedded delay indent */
export type TooltipPropsBasic<Arrow extends ArrowProps = ArrowProps> = LabelProps & DescriptionProps & ArrowPropsInclude<Arrow> & {
    open?: boolean;
    disabled?: boolean;
    inDom?: boolean;
    top?: boolean;
    indent?: number;
    delay?: number;
    delayHide?: number;
    embedded?: boolean;
};
export type TooltipProps = TooltipPropsBasic & TooltipPropsToken;
/** Default values for tooltip behavior and timing properties. @keywords tooltip defaults interactive indent delay */
export declare const defaultsTooltip: {
    interactive: boolean;
    indent: number;
    delay: number;
    delayHide: number;
};