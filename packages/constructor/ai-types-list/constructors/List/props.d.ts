// md5:4873dd5ae0cb8047e7bb749dde87fc34 true
import type { ConstrBind, ListRecord, ListSelectedItem, ListSelectedList } from '@dxtmisha/functional';
export type ListPropsToken = {
    axis?: 'x' | 'y';
    divider?: boolean;
};
/** Basic properties for list components @keywords list, props */
export type ListPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, ListItem extends ListItemPropsBasic = ListItemPropsBasic, Input extends InputPropsBasic = InputPropsBasic> = AriaRolePropsInclude & AriaMultiselectablePropsInclude & TextNotFoundPropsInclude & ListItemLazyPropsInclude & {
    /** Currently focused item */
    focus?: ListSelectedItem;
    /** List of selected items */
    selected?: ListSelectedList;
    /** Whether the list is disabled */
    disabled?: boolean;
    /** Whether to use the simplified list mode */
    lite?: boolean;
    /** Data list */
    list?: ListRecord<ListItem>;
    /** Threshold for enabling lite mode */
    liteThreshold?: number;
    /** Search string for highlighting */
    highlight?: string;
    /** Starting length for search highlighting */
    highlightLengthStart?: number;
    /** Whether to show the search input */
    showSearch?: boolean;
    /** Whether to enable filtering mode */
    filterMode?: boolean;
    /** Key for the label in the data object */
    keyLabel?: string;
    /** Key for the value in the data object */
    keyValue?: string;
    /** Maximum number of items */
    max?: string | number;
    /** HTML tag for the list */
    tag?: 'div' | 'button' | 'a' | 'span' | string;
    /** Layout axis */
    axis?: 'x' | 'y';
    /** Whether to show dividers between items */
    divider?: boolean;
    /** Selection style */
    selectionStyle?: ListItem['selectionStyle'];
    /** Additional attributes for list items */
    itemAttrs?: ConstrBind<ListItem>;
    /** Attributes for the item management component */
    itemManagementAttrs?: ConstrBind<ListItem>;
    /** Attributes for the item group component */
    itemGroupAttrs?: ConstrBind<ListItem>;
    /** Attributes for the item menu component */
    itemMenuAttrs?: ConstrBind<ListItem>;
    /** Additional attributes for the search input */
    inputSearchAttrs?: ConstrBind<Input>;
    /** Icon for the down arrow */
    iconArrowDown?: IconValue<Icon>;
    /** Icon for the right arrow */
    iconArrowRight?: IconValue<Icon>;
    /** Icon for the search */
    iconSearch?: IconValue<Icon>;
    /** ARIA role for items */
    roleItem?: RoleType;
    /** Tab index for keyboard navigation */
    tabindex?: string | number;
    /** Whether to enable external control */
    control?: boolean;
};
/** Component property definitions for lists @keywords list, props */
export type ListProps = ListPropsBasic & ListPropsToken;
/** Default property values for the list component @keywords defaults, list */
export declare const defaultsList: {
    axis: string;
    keyLabel: string;
    keyValue: string;
    tag: string;
    role: string;
    tabindex: number;
    lazyCacheHeight: boolean;
};