// md5:667c1bbc5c8db44b0ff241292104b147 true
/** Pagination properties for list components @keywords pagination, page, rows, list */
export type PaginationPropsInclude<T = unknown> = {
    /** Input items list */
    list?: T[];
    /** Current page */
    page?: number | string;
    /** Number of records displayed per page */
    rows?: number | string;
};