// md5:46cb4ab6b3639b9274f5a7c1e9cfccf6 true
/** Components required for ListItem operation. @keywords list-item, components, include */
export type ListItemComponentInclude = {
    /** List item component configuration. */
    listItem?: object;
};
/** Lazy rendering configuration properties for ListItem. @keywords list-item, lazy, rendering */
export type ListItemLazyPropsInclude = {
    /** Enables lazy rendering of item contents. */
    lazy?: boolean;
    /** Root margin for lazy visibility observer. */
    lazyMargin?: string;
    /** Caches measured element height when hidden by lazy rendering. */
    lazyCacheHeight?: boolean;
};