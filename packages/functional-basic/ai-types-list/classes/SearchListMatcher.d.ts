// md5:f779165f1adaa263a787b1f7b4571356 true
/** Matches search values against list data using regular expressions. @keywords search, matcher, regex, filter */
export declare class SearchListMatcher {
    /** Initializes matcher with search item and options. @keywords constructor, init */
    constructor(item: SearchListItem, options: SearchListOptions);
    /** Gets the current regular expression matcher. @keywords get, regexp, pattern */
    get(): RegExp | undefined;
    /** Checks whether the matcher is initialized. @keywords is, initialized, active */
    is(): boolean;
    /** Checks if a value matches the current search expression. @keywords match, selection, test */
    isSelection(value: SearchCacheItem<SearchItem>['value']): boolean;
    /** Rebuilds the matcher from the current item value and options. @keywords update, refresh, rebuild */
    update(): void;
}