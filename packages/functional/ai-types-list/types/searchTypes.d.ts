// md5:90809bd160c7b898bd333da2f40ff686 true
import type { SearchColumns, SearchItem, SearchListValue, SearchOptions } from '@dxtmisha/functional-basic';

export type SearchListValueRef<T extends SearchItem> = RefOrNormal<SearchListValue<T>>;
export type SearchListInput<T extends SearchItem> = SearchListValueRef<T> | (() => SearchListValueRef<T>);
export type SearchColumnsRef<T extends SearchItem, K extends SearchColumns<T>> = RefOrNormal<K>;
export type SearchColumnsInput<T extends SearchItem, K extends SearchColumns<T>> = SearchColumnsRef<T, K> | (() => SearchColumnsRef<T, K>);
export type SearchOptionsInput = RefOrNormalOrFunction<SearchOptions | undefined>;