// md5:179217b85403f9090e79da0be71302ed true
export type AnchorPropsToken = {};
/** Basic properties for the anchor component @keywords anchor, props, navigation */
export type AnchorPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Tooltip extends TooltipProps = TooltipProps> = LabelProps & TooltipPropsInclude<Tooltip> & TextCopiedClipboardPropsInclude & AnchorScrollProps & {
    /** Whether to hide the anchor */
    hide?: boolean;
    /** Unique name of the anchor for navigation */
    name?: string;
    /** Whether copying is enabled */
    isCopy?: boolean;
    /** Icon for the link */
    iconLink?: IconValue<Icon>;
    /** Icon for the tag */
    iconTag?: IconValue<Icon>;
    /** Icon for the copy action */
    iconContentCopy?: IconValue<Icon>;
    /** Delay before hiding */
    delayHide?: number;
};
export type AnchorProps = AnchorPropsBasic & AnchorPropsToken;
/** Default values for anchor properties @keywords anchor, defaults */
export declare const defaultsAnchor: {
    shift: number;
    delayHide: number;
};