// md5:4ac5f672c0411e9ff3c19d35ed051977 true
/** Design token properties for the Cell component. @keywords cell, token, props */
export type CellPropsToken = {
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
/** Base properties for the Cell component. @keywords cell, base, props */
export type CellPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = LabelProps & DescriptionProps & CaptionProps & EnabledProps & IconTrailingPropsInclude<Icon> & ProgressPropsInclude<Progress> & SkeletonPropsInclude & EventClickProps & AriaRolePropsInclude & {
    /** HTML tag for the cell container. */
    tag?: string;
    /** Whether to show the divider. */
    divider?: boolean;
    /** Dynamic hover and active interaction state behavior. */
    dynamic?: boolean;
};
/** Cell component properties. @keywords cell, props */
export type CellProps = CellPropsBasic & CellPropsToken;
/** Default property values for the Cell component. @keywords cell, defaults */
export declare const defaultsCell: {
    divider: boolean;
};