// md5:24c7afeef3ec649c735e20e2d0e8dbaa true
/** Reactive list model for normalization, nested groups, selection, focus, and search matching without UI rendering or input mutation. @keywords list model, normalization, groups, selection, focus, search */
export declare class ListDataRef {
    /** Initializes the list model with reactive data, selection limits, focus, search, and field-key options (defaults: highlightLengthStart=2, keyValue='value', keyLabel='label', min=0, max=9_999_999). @keywords constructor, init, list config */
    constructor(list: RefOrNormal<ListListInput | undefined>, focus?: RefType<ListSelectedItem | undefined> | undefined, highlight?: RefType<string | undefined> | undefined, highlightLengthStart?: RefType<number | undefined> | undefined, filterMode?: RefType<boolean | undefined> | undefined, selected?: RefType<ListSelectedList | undefined> | undefined, keyValue?: RefType<string | undefined> | undefined, keyLabel?: RefType<string | undefined> | undefined, lite?: RefType<number | undefined> | undefined, min?: RefOrNormal<number | string | undefined>, max?: RefOrNormal<number | string | undefined>, parent?: string | undefined);
    /** Normalized entries at the current level. @keywords data, normalized list */
    readonly data: import("vue").ComputedRef<ListList>;
    /** Simplified entries when lite threshold is exceeded, otherwise full normalized data. @keywords lite, simplified list */
    readonly liteData: import("vue").ComputedRef<ListList>;
    /** Current-level entries enriched with focus, highlight, filterMode, selected, and explicit-priority disabled flags. @keywords full data, enriched items */
    readonly fullData: import("vue").ComputedRef<ListDataFull>;
    /** Flattened item, group, and menu entries retaining group headers. @keywords map, flattened list */
    readonly map: import("vue").ComputedRef<ListList>;
    /** Leaf item entries from the flattened map. @keywords leaf items, mapItems */
    readonly mapItems: import("vue").ComputedRef<ListList>;
    /** Item, group, and menu entries from the flattened map. @keywords items, groups, menu */
    readonly items: import("vue").ComputedRef<ListList>;
    /** First matching map index checking label, index, or search, or -1 if unmatched or below length threshold. @keywords highlight, search match, index */
    readonly highlightFirstItem: import("vue").ComputedRef<number>;
    /** Whether at least one leaf matches the selected input. @keywords selected, selection state */
    readonly isSelected: import("vue").ComputedRef<boolean>;
    /** True when current-group selections reach a positive minimum. @keywords min selection, validation */
    readonly isSelectedMin: import("vue").ComputedRef<boolean>;
    /** True when current-group selections reach a positive maximum (falsy max uses default limit). @keywords max selection, validation */
    readonly isSelectedMax: import("vue").ComputedRef<boolean>;
    /** Selected leaves across the flattened map. @keywords selected items, leaves */
    readonly selectedList: import("vue").ComputedRef<ListList>;
    /** Selected entries at the current level. @keywords group selection, selected */
    readonly selectedListInGroup: import("vue").ComputedRef<ListList>;
    /** Labels of selected leaves. @keywords selected labels, names */
    readonly selectedNames: import("vue").ComputedRef<ListNames>;
    /** Values of selected leaves, preserving zero and false. @keywords selected values */
    readonly selectedValues: import("vue").ComputedRef<any[]>;
    /** Checks whether current-level length exceeds a nonzero lite threshold. @keywords lite, threshold */
    isLite(): boolean;
    /** Checks whether the focused index exists in the flattened map. @keywords focus, check */
    isFocus(): boolean;
    /** Reports whether search matched any entry in the map. @keywords highlight, search match */
    isHighlight(): boolean;
    /** True when query is below minimum length or at least one match exists. @keywords highlight active, search */
    isHighlightActive(): boolean;
    /** Returns the current-level entry count. @keywords length, count */
    getLength(): number;
    /** Returns the flattened map count including group and menu entries. @keywords map length, count */
    getLengthByMap(): number;
    /** Returns the item, group, and menu count from the flattened map. @keywords items length, count */
    getLengthByItems(): number;
    /** Returns the supplied focus value. @keywords focus, getFocus */
    getFocus(): ListSelectedItem | undefined;
    /** Finds the focused entry at the current level only. @keywords focus item, current level */
    getFocusItem(): ListDataItem | undefined;
    /** Returns the search query text. @keywords highlight, search text */
    getHighlight(): string | undefined;
    /** Returns the minimum search-length threshold, defaulting to 2. @keywords highlight length, threshold */
    getHighlightLengthStart(): number;
    /** Returns the supplied selection identifier or array. @keywords selected, getSelected */
    getSelected(): ListSelectedList | undefined;
    /** Steps from the first selected leaf (or returns first leaf if none; undefined if empty). @keywords selection navigation, step */
    getSelectedByStep(step: number): ListSelectedItem | undefined;
    /** Returns the next selected-relative leaf index with boundary wrapping. @keywords next selection, wrap */
    getSelectedNext(): ListSelectedItem | undefined;
    /** Returns the previous selected-relative leaf index with boundary wrapping. @keywords previous selection, wrap */
    getSelectedPrev(): ListSelectedItem | undefined;
    /** Steps in leaf-only map; out-of-range positive returns first, negative returns last, zero keeps known item. @keywords item navigation, step */
    getItemByStep(item: ListDataItem, step: number): ListDataItem | undefined;
    /** Returns the next leaf after an item, wrapping to the first. @keywords next item, wrap */
    getItemNext(item: ListDataItem): ListDataItem | undefined;
    /** Returns the previous leaf before an item, wrapping to the last. @keywords previous item, wrap */
    getItemPrev(item: ListDataItem): ListDataItem | undefined;
    /** Looks up an index in the map and steps through leaves; returns undefined if unknown. @keywords index navigation, step */
    getIndexByStep(index: string, step: number): ListDataItem | undefined;
    /** Resolves an index and returns its next leaf. @keywords next index, leaf */
    getIndexNext(index: string): ListDataItem | undefined;
    /** Resolves an index and returns its previous leaf. @keywords previous index, leaf */
    getIndexPrev(index: string): ListDataItem | undefined;
    /** Looks up an entry by index in the flattened map and returns its map key and item. @keywords find item, index, map */
    getItemByIndex(index?: string): {
        key: number;
        item: ListDataItem;
    } | undefined;
    /** Returns the entry at a flattened-map position, or undefined. @keywords get item, map key */
    getItemByKey(key: number): ListDataItem | undefined;
    /** Returns the first item, group, or menu entry matching the parent index. @keywords first item, parent */
    getFirstItemByParent(parent: string | undefined): ListDataItem | undefined;
    /** Returns the last item, group, or menu entry matching the parent index. @keywords last item, parent */
    getLastItemByParent(parent: string | undefined): ListDataItem | undefined;
    /** Returns a cached child ListDataRef sharing state refs and limits, recreated if group source identity changes. @keywords sublist, nested group, child model */
    getSubList(item: ListDataItem): ListDataRef;
}