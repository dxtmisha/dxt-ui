// md5:690d89541fbdd24cdb432e4939d33e03 true
import type { ConstrBind, ListRecord, ListSelectedItem, ListSelectedList } from '@dxtmisha/functional';
type ListPropsToken = {
    axis?: 'x' | 'y';
    divider?: boolean;
};
/** Basic list component properties. @keywords list props configuration */
export type ListPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, ListItem extends ListItemPropsBasic = ListItemPropsBasic, Input extends InputPropsBasic = InputPropsBasic> = AriaRolePropsInclude & AriaMultiselectablePropsInclude & TextNotFoundPropsInclude & TextSearchPropsInclude & ListItemLazyPropsInclude & {
    /** Currently focused item. */
    focus?: ListSelectedItem;
    /** Selected item list. */
    selected?: ListSelectedList;
    /** Whether the list is disabled. */
    disabled?: boolean;
    /** Whether simplified list mode is enabled. */
    lite?: boolean;
    /** Data list. */
    list?: ListRecord<ListItem>;
    /** Threshold for enabling lite mode. */
    liteThreshold?: number;
    /** Search string for highlighting. */
    highlight?: string;
    /** Starting length for search highlighting. */
    highlightLengthStart?: number;
    /** Whether to show the search input. */
    showSearch?: boolean;
    /** Whether filtering mode is enabled. */
    filterMode?: boolean;
    /** Data object key for labels. */
    keyLabel?: string;
    /** Data object key for values. */
    keyValue?: string;
    /** Maximum number of items. */
    max?: string | number;
    /** HTML tag for the list. */
    tag?: string;
    /** Layout axis. */
    axis?: 'x' | 'y';
    /** Whether to show dividers between items. */
    divider?: boolean;
    /** Selection style for items. */
    selectionStyle?: ListItem['selectionStyle'];
    /** Additional attributes for list items. */
    itemAttrs?: ConstrBind<ListItem>;
    /** Additional attributes for item management component. */
    itemManagementAttrs?: ConstrBind<ListItem>;
    /** Additional attributes for item group component. */
    itemGroupAttrs?: ConstrBind<ListItem>;
    /** Additional attributes for item menu component. */
    itemMenuAttrs?: ConstrBind<ListItem>;
    /** Additional attributes for the search input. */
    inputSearchAttrs?: ConstrBind<Input>;
    /** Icon for the down arrow. */
    iconArrowDown?: IconValue<Icon>;
    /** Icon for the right arrow. */
    iconArrowRight?: IconValue<Icon>;
    /** Icon for search. */
    iconSearch?: IconValue<Icon>;
    /** ARIA role for items. */
    roleItem?: RoleType;
    /** Tab index for keyboard navigation. */
    tabindex?: string | number;
    /** Whether external control is enabled. */
    control?: boolean;
};
/** Incoming list properties. @keywords list props configuration */
export type ListProps = ListPropsBasic & ListPropsToken;
/** Default list property values. @keywords list defaults */
export declare const defaultsList: {
    axis: string;
    focus: undefined;
    selected: undefined;
    keyLabel: string;
    keyValue: string;
    tag: string;
    role: string;
    tabindex: number;
    lazyCacheHeight: boolean;
};