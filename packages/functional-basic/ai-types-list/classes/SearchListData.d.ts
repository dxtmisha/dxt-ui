// md5:f5b1732fa6a84387776a6714112880d6 true
/** Manages and formats the search data list and its cache. @keywords search, list, data, cache, format */
export declare class SearchListData<T extends SearchItem, K extends SearchColumns<T>> {
    /** Initializes SearchListData with list, columns, search state, and options. @keywords constructor, init, search, list, options */
    constructor(list: SearchListValue<T>, columns: K | undefined, item: SearchListItem, options: SearchListOptions);
    /** Checks if both list and columns are provided for column-based search. @keywords is, validate, list, columns, type-guard */
    is(): this is this & {
        list: T[];
        columns: string[];
    };
    /** Checks if the search list is provided. @keywords isList, validate, list, type-guard */
    isList(): this is this & {
        list: T[];
    };
    /** Returns the configured search columns. @keywords getColumns, columns, search */
    getColumns(): K | undefined;
    /** Returns the original search list. @keywords getList, list, data */
    getList(): SearchListValue<T>;
    /** Sets new search columns and regenerates the cache. @keywords setColumns, columns, cache, update */
    setColumns(columns?: SearchColumns<T>): this;
    /** Sets a new list and regenerates the cache. @keywords setList, list, cache, update */
    setList(list: SearchListValue<T>): this;
    /** Finds the cached entry corresponding to the original item. @keywords findCacheItem, cache, lookup, item */
    findCacheItem(item: T): SearchCacheItem<T> | undefined;
    /** Iterates over the cached list to build a formatted list via callback. @keywords forEach, iterate, cache, format */
    forEach(callback: (item: SearchCacheItem<T>['item'], value: SearchCacheItem<T>['value']) => SearchFormatItem<T, K> | undefined): SearchFormatList<T, K>;
    /** Formats an item with encoded text and highlight spans when selected. @keywords toFormatItem, format, highlight, selection, search */
    toFormatItem(item: T, selection: boolean): SearchFormatItem<T, K>;
}