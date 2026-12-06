// md5:914a38ad8c7363845febe16571ad55d4 true
import type { ApiFetch, ConstrBind, ListRecord, ListSelectedList, NormalOrPromise } from '@dxtmisha/functional';

export type MenuPropsToken = {
    hideList?: boolean;
    barsAdaptive?: 'showAlways';
};

export type MenuPropsBasic<List extends ListPropsBasic = ListPropsBasic, ListItem extends ListItemPropsBasic = ListItemPropsBasic, Bars extends BarsPropsBasic = BarsPropsBasic, Window extends WindowPropsBasic = WindowPropsBasic> = BarsPropsInclude<Bars> & WindowPropsInclude<Window> & ModelPropsSelected & ListItemLazyPropsInclude & {
    /** Selected item identifiers or values. */
    selected?: ListSelectedList;
    /** Whether to hide the list. */
    hideList?: boolean;
    /** Data record list. */
    list?: ListRecord<ListItem>;
    /** Threshold count for enabling lite mode. */
    liteThreshold?: number;
    /** Search string for text highlighting. */
    highlight?: string;
    /** Minimum search text length to begin highlighting. */
    highlightLengthStart?: number;
    /** Whether to display the search input field. */
    showSearch?: boolean;
    /** Whether filtering mode is enabled. */
    filterMode?: boolean;
    /** AJAX endpoint or function returning list items. */
    ajax?: string | (() => NormalOrPromise<ListRecord<ListItem>>);
    /** Fetch handler instance for network requests. */
    request?: ApiFetch;
    /** Whether to cache fetched results. */
    cache?: boolean;
    /** Property key for item label display. */
    keyLabel?: string;
    /** Property key for item value resolution. */
    keyValue?: string;
    /** Maximum item display limit. */
    max?: string | number;
    /** HTML tag name for rendered menu items. */
    tag?: ListItemProps['tag'];
    /** Navigation scroll or jump step size. */
    step?: string | number;
    /** Visual style applied to selection. */
    selectionStyle?: ListItem['selectionStyle'];
    /** Additional bound attributes for the list container. */
    listAttrs?: ConstrBind<List>;
    /** Additional bound attributes for individual list items. */
    itemAttrs?: ConstrBind<ListItem>;
    /** ARIA accessibility role for the list container. */
    roleList?: RoleType;
    /** ARIA accessibility role for individual items. */
    roleItem?: RoleType;
    /** Whether selection matches item by value instead of key. */
    isSelectedByValue?: boolean;
    /** Whether menu renders in embedded mode without popup window. */
    embedded?: boolean;
};

export type MenuProps = MenuPropsBasic & MenuPropsToken;

/** Default property values for the menu component. @keywords menu, defaults */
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