// md5:f3971d690f713ea47b11d56aef6e0829 true
import { type Ref } from 'vue';
import { SearchList, type SearchColumns, type SearchItem, type SearchOptions } from '@dxtmisha/functional-basic';

export interface UseSearchValueRef {
    search: Ref<string>;
    searchDelay: Ref<string>;
    loading: Ref<boolean>;
}

/** Manages search input state, debounce delays, and delay loading status. @keywords search, debounce, delay, query, state */
export declare function useSearchValueRef<T extends SearchItem, K extends SearchColumns<T>>(item: SearchList<T, K>, value?: Ref<string>, getOptions?: () => SearchOptions | undefined): UseSearchValueRef;