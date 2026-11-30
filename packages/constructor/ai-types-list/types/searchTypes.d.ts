// md5:ea384861b9e8171f012e466c71f14f87 true
import type { SearchOptions } from '@dxtmisha/functional';

/** Search properties for components and search inclusion. @keywords search, query, filter, columns */
export type SearchPropsInclude<T = unknown> = {
    /** Input items list. */
    list?: T[];
    /** Search string query. */
    search?: string;
    /** Column or field names to search in. */
    searchColumns?: string[];
    /** Additional search configuration options. */
    searchOptions?: SearchOptions;
};