// md5:82d23ae11a09cd1704b160bcb283a75c true
/** Shared tool properties for menu trigger components. @keywords menu button trigger tool props */
export type MenuButtonPropsTool<Icon extends IconPropsBasic = IconPropsBasic> = {
    labelSeparator?: string;
    icon?: IconValue<Icon>;
    hideLabelValue?: boolean;
    hideValueIcon?: boolean;
    hideList?: boolean;
    showSearch?: boolean;
    filterMode?: boolean;
    iconArrowDown?: IconValue<Icon>;
};