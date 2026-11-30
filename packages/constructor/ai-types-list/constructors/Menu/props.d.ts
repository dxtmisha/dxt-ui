// md5:2866e5cd7800ac5d3bfb61657613628d true
import type { ApiFetch, ConstrBind, ListRecord, ListSelectedList, NormalOrPromise } from '@dxtmisha/functional';

export type MenuPropsToken = {
    hideList?: boolean;
    barsAdaptive?: 'showAlways';
};

export type MenuPropsBasic<List extends ListPropsBasic = ListPropsBasic, ListItem extends ListItemPropsBasic = ListItemPropsBasic, Bars extends BarsPropsBasic = BarsPropsBasic, Window extends WindowPropsBasic = WindowPropsBasic> = BarsPropsInclude<Bars> & WindowPropsInclude<Window> & ModelPropsSelected & ListItemLazyPropsInclude & {
    /** Selected items list. */
    selected?: ListSelectedList;
    /** Whether to hide the list. */
    hideList?: boolean;
    /** Data list items. */
    list?: ListRecord<ListItem>;
    /** Threshold for enabling lite rendering mode. */
    liteThreshold?: number;
    /** Search query string to highlight. */
    highlight?: string;
    /** Minimum search length to start highlighting. */
    highlightLengthStart?: number;
    /** Whether to display the search input. */
    showSearch?: boolean;
    /** Enables item filtering mode. */
    filterMode?: boolean;
    /** AJAX endpoint URL or fetch function for items. */
    ajax?: string | (() => NormalOrPromise<ListRecord<ListItem>>);
    /** Fetch request handler function. */
    request?: ApiFetch;
    /** Whether to cache fetched data. */
    cache?: boolean;
    /** Field key for the label in data objects. */
    keyLabel?: string;
    /** Field key for the value in data objects. */
    keyValue?: string;
    /** Maximum number of displayed items. */
    max?: string | number;
    /** HTML tag for the menu item component. */
    tag?: ListItemProps['tag'];
    /** Navigation step count. */
    step?: string | number;
    /** Item selection visual style. */
    selectionStyle?: ListItem['selectionStyle'];
    /** Additional attributes for the List component. */
    listAttrs?: ConstrBind<List>;
    /** Additional attributes for list item components. */
    itemAttrs?: ConstrBind<ListItem>;
    /** ARIA role for the list container. */
    roleList?: RoleType;
    /** ARIA role for list items. */
    roleItem?: RoleType;
    /** Determines selection matching by item value. */
    isSelectedByValue?: boolean;
    /** Whether the menu is embedded inline. */
    embedded?: boolean;
};

/** Menu component properties. @keywords menu props */
export type MenuProps = MenuPropsBasic & MenuPropsToken;

/** Default configuration values for Menu component properties. @keywords menu defaults options */
export declare const defaultsMenu: {
    liteThreshold: number;
    barsHide: boolean;
    barsBackHide: boolean;
    tag: string;
    step: number;
    autoClose: boolean;
    lazy: boolean;
    lazyCacheHeight: boolean;
};