// md5:8701fdfcdeff6a9e1ea1e5fc79694bf5 true
import { type ComputedRef, type Ref } from 'vue';
import { type FormattersOptionsList, type ApiData, type ApiInstance, type ArrayToItem, type SearchColumns, type SearchFormatList, type FormattersListColumns, type ApiFetch } from '@dxtmisha/functional-basic';
/**
 * Composable for comprehensive API request orchestration: GET loading, list formatting, client-side search, and POST/PUT/DELETE mutations via a single reactive interface.
 *
 * @note Use with `executeUse` (`executeUseProvide`/`executeUseGlobal`) for centralized state.
 * @remarks Formatting: recommended for values (prices, counts), dates, currency, units, statuses; not recommended for technical identifiers (ID, UUID, account numbers, types, internal codes).
 * @example
 * const productId = ref<number>()
 * const productPath = computed(() => productId.value ? `/api/v1/products/${productId.value}` : undefined)
 * const products = useApiManagementRef(
 *   { path: '/api/v1/products', skeleton: () => Array(5).fill({ id: 0, name: 'Loading...', price: 0, createdAt: '' }) },
 *   { price: { type: FormattersType.currency, options: { options: 'USD' } }, createdAt: { type: FormattersType.date, options: { type: 'date' } } },
 *   { columns: ['name', 'category'] },
 *   { path: '/api/v1/products' },
 *   { path: productPath },
 *   { path: productPath }
 * )
 * // products.list.value, await products.sendPost(...), productId.value = 7, await products.sendPut(...)
 * @keywords useApiManagementRef, API management, reactive API, GET, POST, PUT, DELETE, search, formatters, skeleton, composable
 */
export declare function useApiManagementRef<Return extends ApiManagementValue, FormattersOptions extends FormattersOptionsList, Post extends Record<string, any>, Put extends Record<string, any>, Delete extends Record<string, any>, Type extends ApiManagementValue = Return, Item extends ArrayToItem<Return> = ArrayToItem<Return>, ItemFormatters extends FormattersListColumns<Item, FormattersOptions>[number] = FormattersListColumns<Item, FormattersOptions>[number], Columns extends SearchColumns<ItemFormatters> = []>(propsGet: ApiManagementGet<Return, Type>, formattersOptions?: FormattersOptions, searchOptions?: ApiManagementSearch<Item, Columns>, postRequest?: ApiManagementRequest<Post>, putRequest?: ApiManagementRequest<Put>, deleteRequest?: ApiManagementRequest<Delete>, action?: () => Promise<void> | void, actionSuccess?: () => Promise<void> | void, actionError?: () => Promise<void> | void, apiInstance?: ApiInstance): {
    /** Whether data passed the `typeData` check. */
    isValid: ComputedRef<boolean>;
    /** Status of response contract validation. */
    isResponseContractValid: ComputedRef<boolean>;
    /** Result of response validation. */
    responseValidationResult: ComputedRef<import("@dxtmisha/functional-basic").ApiDataValidation | undefined>;
    /** Processed data array (supports skeleton, formatters, and search). */
    list: ComputedRef<SearchFormatList<ItemFormatters, Columns>>;
    /** Raw reactive data from `useApiRef`. */
    readonly data: ComputedRef<ApiData<Return> | undefined>;
    /** Current request error. */
    errorItem: ComputedRef<import("@dxtmisha/functional-basic").ApiErrorItem | undefined>;
    /** Current number of items in `list` (changes with search). */
    readonly length: ComputedRef<number>;
    /** Total number of items in raw `data`. */
    lengthData: ComputedRef<number>;
    /** Initial loading flag (true when no data yet). */
    starting: ComputedRef<boolean>;
    /** Active read process flag. */
    reading: Ref<boolean, boolean>;
    /** Loading state for the main GET request. */
    loading: Ref<boolean, boolean>;
    /** Loading state during search processing. */
    loadingSearch: Ref<boolean, boolean> | undefined;
    /** Loading state for POST mutation. */
    loadingPost: Ref<boolean, boolean> | undefined;
    /** Loading state for PUT mutation. */
    loadingPut: Ref<boolean, boolean> | undefined;
    /** Loading state for DELETE mutation. */
    loadingDelete: Ref<boolean, boolean> | undefined;
    /** Whether search is currently active. */
    isSearch: ComputedRef<boolean> | undefined;
    /** Reactive search string (proxy to `searchOptions.value`). */
    search: Ref<string>;
    /** Manual initialization. @keywords init, initialize, manual */
    init: () => void;
    /** SSR initialization. @keywords initSsr, SSR, initialization */
    initSsr: () => void;
    /** Force reset the GET request and clear state. @keywords reset, clear, restart */
    reset: () => Promise<void>;
    /** Abort the current network request. @keywords abort, cancel, stop */
    abort: () => void;
    /** Execute POST mutation request. @keywords sendPost, POST, create, mutation */
    sendPost: (request?: ApiFetch["request"]) => Promise<Post | undefined>;
    /** Execute PUT mutation request. @keywords sendPut, PUT, update, mutation */
    sendPut: (request?: ApiFetch["request"]) => Promise<Put | undefined>;
    /** Execute DELETE mutation request. @keywords sendDelete, DELETE, remove, mutation */
    sendDelete: (request?: ApiFetch["request"]) => Promise<Delete | undefined>;
};