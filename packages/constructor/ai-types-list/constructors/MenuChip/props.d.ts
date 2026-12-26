// md5:d1bcd9868a1026a1b444a84c83f4d2bd true
/** Incoming properties for MenuChip component. @keywords menu chip props basic */
export type MenuChipPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Chip extends ChipPropsBasic = ChipPropsBasic, Menu extends MenuPropsBasic = MenuPropsBasic> = LabelProps & ChipPropsInclude<Chip> & FieldSelectLiteProps & MenuPropsInclude<Menu> & MenuButtonPropsTool<Icon>;
/** Incoming properties for MenuChip component. @keywords menu chip props */
export type MenuChipProps = MenuChipPropsBasic;
/** Default values for MenuChip properties. @keywords menu chip defaults */
export declare const defaultsMenuChip: {
  labelSeparator: string;
  hideLabelValue: boolean;
  hideValueIcon: boolean;
};