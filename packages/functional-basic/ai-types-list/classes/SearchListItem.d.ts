// md5:e2388b325570ef849c5df13e08ab0a77 true
/** Represents a search item's value and search state. @keywords search, item, state, value */
export declare class SearchListItem {
    /** Initializes a SearchListItem with an initial value and search options. @keywords constructor, init, search, options */
    constructor(value: string | undefined, options: SearchListOptions);
    /** Returns the current search value as a string. @keywords get, value, string */
    get(): string;
    /** Sets a new search value and returns this instance. @keywords set, value, update */
    set(value?: string): this;
    /** Checks whether the search value is populated. @keywords check, filled, exists, typeguard */
    is(): this is this & {
        value: string;
    };
    /** Checks whether the value is populated and meets the minimum search length limit. @keywords search, length, limit, check */
    isSearch(): boolean;
}