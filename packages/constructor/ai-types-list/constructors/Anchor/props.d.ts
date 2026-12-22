// md5:233f865e413a947793f646861006b5a3 true
type AnchorPropsToken = {};
/** Base properties for the anchor component. @keywords anchor props base */
export type AnchorPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Tooltip extends TooltipProps = TooltipProps> = LabelProps & TooltipPropsInclude<Tooltip> & TextCopiedClipboardPropsInclude & AnchorScrollProps & {
    /** Whether to hide the anchor. @keywords hide visibility anchor */
    hide?: boolean;
    /** Unique anchor name for navigation. @keywords name anchor navigation */
    name?: string;
    /** Whether copying is enabled. @keywords copy clipboard anchor */
    isCopy?: boolean;
    /** Icon for the link. @keywords icon link anchor */
    iconLink?: IconValue<Icon>;
    /** Icon for the tag. @keywords icon tag anchor */
    iconTag?: IconValue<Icon>;
    /** Icon for the copy action. @keywords icon copy anchor */
    iconContentCopy?: IconValue<Icon>;
    /** Delay before hiding. @keywords delay hide anchor */
    delayHide?: number;
};
export type AnchorProps = AnchorPropsBasic & AnchorPropsToken;
/** Default anchor property values. @keywords anchor defaults */
export declare const defaultsAnchor: {
    shift: number;
    delayHide: number;
};