// md5:230a5d802cc5da432a500239ce56bba5 true
/** Manages search list configuration options. @keywords search, options, configuration */
export declare class SearchListOptions {
    /** Initializes SearchListOptions with optional search configuration. @keywords init, constructor, options */
    constructor(options?: SearchOptions | undefined);
    /** Gets the CSS class name for highlighting search matches. @keywords highlight, css, class */
    getClassName(): string;
    /** Gets the search debounce delay in milliseconds. @keywords delay, debounce, timeout */
    getDelay(): number;
    /** Checks whether exact match search is enabled. @keywords exact, match, strict */
    getFindExactMatch(): boolean;
    /** Gets the minimum character count required to trigger search. @keywords limit, minimum, threshold */
    getLimit(): number;
    /** Gets the current search options object. @keywords options, config, settings */
    getOptions(): SearchOptions;
    /** Checks whether all items are returned regardless of search match. @keywords filter, returnAll, unmatched */
    getReturnEverything(): boolean;
    /** Updates the search options configuration. @keywords set, update, options */
    setOptions(options?: SearchOptions): this;
}