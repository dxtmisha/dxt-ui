// md5:befaf897bf752e07a435389b54391248 true
import { type ComputedRef, type Ref } from 'vue';
import { type SearchColumns, type SearchFormatList, type SearchItem } from '@dxtmisha/functional-basic';

export interface UseSearchRef<T extends SearchItem, K extends SearchColumns<T>> {
  isSearch: ComputedRef<boolean>;
  search: Ref<string>;
  loading: Ref<boolean>;
  listSearch: ComputedRef<SearchFormatList<T, K>>;
  length: ComputedRef<number>;
}

/** Reactive search composable with debouncing, formatting, and highlighting. @keywords search, reactive, filter, highlight, query, composable */
export declare function useSearchRef<T extends SearchItem, K extends SearchColumns<T>>(list: SearchListInput<T>, columns?: SearchColumnsInput<T, K>, value?: Ref<string>, options?: SearchOptionsInput): UseSearchRef<T, K>;