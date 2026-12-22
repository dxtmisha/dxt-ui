// md5:e99b14c39d6d5a53e7af6798efd57f19 true
import type { ConstrBind, ListRecord, ListSelectedItem, ListSelectedList } from '@dxtmisha/functional';
type ListPropsToken = { axis?: 'x' | 'y'; divider?: boolean };
/** Basic list props with generic icon, item, and input types. @keywords list props basic items */
export type ListPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, ListItem extends ListItemPropsBasic = ListItemPropsBasic, Input extends InputPropsBasic = InputPropsBasic> = AriaRolePropsInclude & AriaMultiselectablePropsInclude & TextNotFoundPropsInclude & ListItemLazyPropsInclude & {
    /** Currently focused item. */
    focus?: ListSelectedItem;
    /** List of selected items. */
    selected?: ListSelectedList;
    /** Whether the list is disabled. */
    disabled?: boolean;
    /** Use the simplified list mode. */
    lite?: boolean;
    /** Data list of items. */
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
    /** Key for the label in data objects. */
    keyLabel?: string;
    /** Key for the value in data objects. */
    keyValue?: string;
    /** Maximum number of items. */
    max?: string | number;
    /** HTML tag for the list. */
    tag?: 'div' | 'button' | 'a' | 'span' | string;
    /** Layout axis. */
    axis?: 'x' | 'y';
    /** Whether to show dividers between items. */
    divider?: boolean;
    /** Selection style. */
    selectionStyle?: ListItem['selectionStyle'];
    /** Additional attributes for list items. */
    itemAttrs?: ConstrBind<ListItem>;
    /** Attributes for the item management component. */
    itemManagementAttrs?: ConstrBind<ListItem>;
    /** Attributes for the item group component. */
    itemGroupAttrs?: ConstrBind<ListItem>;
    /** Attributes for the item menu component. */
    itemMenuAttrs?: ConstrBind<ListItem>;
    /** Additional attributes for the search input. */
    inputSearchAttrs?: ConstrBind<Input>;
    /** Icon for the down arrow. */
    iconArrowDown?: IconValue<Icon>;
    /** Icon for the right arrow. */
    iconArrowRight?: IconValue<Icon>;
    /** Icon for the search. */
    iconSearch?: IconValue<Icon>;
    /** ARIA role for items. */
    roleItem?: RoleType;
    /** Tab index for keyboard navigation. */
    tabindex?: string | number;
    /** Whether to enable external control. */
    control?: boolean;
};
/** Incoming list properties. @keywords list props incoming */
export type ListProps = ListPropsBasic & ListPropsToken;
/** Default values for list properties. @keywords defaults list */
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