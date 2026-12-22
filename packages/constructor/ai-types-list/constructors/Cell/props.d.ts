// md5:efde8c5783e1dda0654c9eec46d7770d true
type CellPropsToken = {
    focus?: boolean;
    selected?: boolean;
    readonly?: boolean;
    disabled?: boolean;
    dynamic?: boolean;
    dynamicHover?: boolean;
    divider?: boolean;
    dividerLabel?: 'always' | 'none';
    iconTop?: boolean;
};
/** Base properties for Cell. @keywords cell base props label description caption enabled icon progress skeleton click aria role tag divider dynamic */
export type CellPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = LabelProps & DescriptionProps & CaptionProps & EnabledProps & IconTrailingPropsInclude<Icon> & ProgressPropsInclude<Progress> & SkeletonPropsInclude & EventClickProps & AriaRolePropsInclude & {
    /** HTML tag for the cell container. */
    tag?: string;
    /** Whether to show the divider. */
    divider?: boolean;
    /** Whether the cell has dynamic behavior (hover/active states). */
    dynamic?: boolean;
};
export type CellProps = CellPropsBasic & CellPropsToken;
/** Default values for Cell properties. @keywords cell defaults divider */
export declare const defaultsCell: {
    divider: boolean;
};