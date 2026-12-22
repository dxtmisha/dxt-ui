// md5:f496271f7765089af4f79494dc9ac0e3 true
type MenuPropsToken = {
    hideList?: boolean;
    barsAdaptive?: 'showAlways';
};
/** Basic properties for Menu component. @keywords menu props basic list items */
export type MenuPropsBasic<List extends ListPropsBasic = ListPropsBasic, ListItem extends ListItemPropsBasic = ListItemPropsBasic, Bars extends BarsPropsBasic = BarsPropsBasic, Window extends WindowPropsBasic = WindowPropsBasic> = BarsPropsInclude<Bars> & WindowPropsInclude<Window> & ModelPropsSelected & ListItemLazyPropsInclude & {
    /** List of selected items. */
    selected?: ListSelectedList;
    /** Whether to hide the list. */
    hideList?: boolean;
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
    /** Whether to enable filtering mode. */
    filterMode?: boolean;
    /** AJAX request or function to fetch the list. */
    ajax?: string | (() => NormalOrPromise<ListRecord<ListItem>>);
    /** Fetch function for the request. */
    request?: ApiFetch;
    /** Whether to cache the results. */
    cache?: boolean;
    /** Key for the label in the data object. */
    keyLabel?: string;
    /** Key for the value in the data object. */
    keyValue?: string;
    /** Maximum number of items. */
    max?: string | number;
    /** HTML tag for the menu item. */
    tag?: ListItemProps['tag'];
    /** Step for navigation. */
    step?: string | number;
    /** Selection style. */
    selectionStyle?: ListItem['selectionStyle'];
    /** Additional attributes for the List component. */
    listAttrs?: ConstrBind<List>;
    /** Additional attributes for the List Item components. */
    itemAttrs?: ConstrBind<ListItem>;
    /** ARIA role for the list. */
    roleList?: RoleType;
    /** ARIA role for items. */
    roleItem?: RoleType;
    /** Whether selection is determined by value. */
    isSelectedByValue?: boolean;
    /** Whether the menu is embedded. */
    embedded?: boolean;
};
/** Incoming menu properties. @keywords menu props incoming */
export type MenuProps = MenuPropsBasic & MenuPropsToken;
/** Default values for menu properties. @keywords menu defaults */
export declare const defaultsMenu: {
    modelSelected: undefined;
    selected: undefined;
    liteThreshold: number;
    barsHide: boolean;
    barsBackHide: boolean;
    tag: string;
    step: number;
    autoClose: boolean;
    lazy: boolean;
    lazyCacheHeight: boolean;
};