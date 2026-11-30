// md5:eea0f234366614a70d6c33b39ec7e7a4 true
import type { Ref } from 'vue';
import type { SortDir, SortFunction } from '@dxtmisha/functional';
/** Target column or property keys for sorting. @keywords sort, column, key */
export type SortColumn = string | readonly string[] | Record<string, SortDir>;
/** Priority target column, reactive ref, or getter callback for sorting. @keywords sort, column, reactive, ref */
export type SortIncludeSort = SortColumn | Readonly<Ref<SortColumn | undefined>> | (() => SortColumn | Readonly<Ref<SortColumn | undefined>> | undefined);
/** Priority sorting direction, reactive ref, or getter callback for sorting. @keywords sort, direction, reactive, ref */
export type SortIncludeSortDir = SortDir | Readonly<Ref<SortDir | undefined>> | (() => SortDir | Readonly<Ref<SortDir | undefined>> | undefined);
/** Target list array, reactive ref, or getter callback for sorting. @keywords sort, list, reactive, ref */
export type SortIncludeList<T = unknown> = readonly T[] | Readonly<Ref<readonly T[] | undefined>> | (() => readonly T[] | Readonly<Ref<readonly T[] | undefined>> | undefined);
/** Sort properties for components and sorting composables. @keywords sort, props, configuration */
export type SortPropsInclude<T = unknown> = {
  /** Input items list. @keywords list, items */
  list?: T[];
  /** Target column or property keys for sorting. @keywords sort, column */
  sort?: SortColumn;
  /** Sorting direction. @keywords sort, direction */
  sortDir?: SortDir;
  /** Custom sorting comparison function. @keywords sort, compare, function */
  sortFunction?: SortFunction<T>;
};