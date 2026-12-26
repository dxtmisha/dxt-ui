// md5:513d79eb527adbad6ab3b80bdc7aa6ef true
/** Token properties for Chip: focus, disabled, selected, readonly, adaptive, container, inverse, grid, textAlign, labelDir. @keywords chip tokens props */
type ChipPropsToken = {
    focus?: boolean;
    disabled?: boolean;
    selected?: boolean;
    readonly?: boolean;
    adaptive?: 'iconAlways' | 'block' | 'auto';
    container?: boolean;
    inverse?: boolean;
    inverseContrast?: boolean;
    grid?: boolean;
    textAlign?: 'left' | 'center' | 'right';
    labelDir?: 'ltr' | 'rtl';
};
/** Basic properties for the Chip component, extending button properties (icon and progress generics). @keywords chip props basic button icon progress */
export type ChipPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = ButtonPropsBasic<Icon, Progress>;
/** Incoming properties for the Chip component, combining basic props with token props. @keywords chip props incoming */
export type ChipProps = ChipPropsBasic & ChipPropsToken;
/** Default values for Chip properties, including the default HTML tag. @keywords chip defaults values tag */
export declare const defaultsChip: {
    tag: string;
};