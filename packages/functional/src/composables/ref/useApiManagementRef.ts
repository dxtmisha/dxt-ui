import { computed, type ComputedRef, type Ref } from 'vue'
import {
  type FormattersOptionsList,
  type FormattersReturn,
  type ApiData,
  type ApiInstance,
  type ArrayToItem,
  type SearchColumns,
  type SearchFormatList,
  type FormattersListColumns,
  type ApiFetch,
  executePromise,
  isFunction,
  isApiSuccess
} from '@dxtmisha/functional-basic'

import { useApiRef } from './useApiRef'
import { useApiPost } from './useApiPost'
import { useApiPut } from './useApiPut'
import { useApiDelete } from './useApiDelete'
import { useFormattersRef } from './useFormattersRef'
import { useSearchRef } from './useSearchRef'

import type {
  ApiManagementGet,
  ApiManagementRequest,
  ApiManagementSearch,
  ApiManagementValue
} from '../../types/apiTypes'

/**
 * A powerful composable for comprehensive API request orchestration.
 * It centrally manages data loading (GET), list formatting, client-side searching,
 * and mutations (POST, PUT, DELETE) through a single reactive interface.
 *
 * Мощный композабл для комплексной оркестрации API-запросов.
 * Он централизованно управляет загрузкой данных (GET), форматированием списков,
 * клиентским поиском и мутациями (POST, PUT, DELETE) через единый реактивный интерфейс.
 *
 * @template Return type of data returned by the API / тип данных, возвращаемых API
 * @template FormattersOptions optional formatting rules / опциональные правила форматирования
 * @template Post data type for POST creation request / тип данных для POST-запроса создания
 * @template Put data type for PUT update request / тип данных для PUT-запроса обновления
 * @template Delete data type for DELETE removal request / тип данных для DELETE-запроса удаления
 * @template Type original data type (before transformation) / тип исходных данных (до трансформации)
 * @template Item type of a single item in the data list / тип одного элемента из списка данных
 * @template ItemFormatters item type after formatters are applied / тип элемента после применения форматировщиков
 * @template Columns search columns derived from formatting / колонки, по которым производится поиск
 *
 * @param propsGet main GET request settings (path, reactivity, skeleton, etc.) / настройки главного GET-запроса
 * @param formattersOptions optional reactive formatting rules / правила для реактивного форматирования данных
 * @param searchOptions optional client-side search settings / настройки для клиентского поиска по списку
 * @param postRequest optional POST mutation settings / настройки для POST-запроса создания
 * @param putRequest optional PUT mutation settings / настройки для PUT-запроса обновления
 * @param deleteRequest optional DELETE mutation settings / настройки для DELETE-запроса удаления
 * @param action common callback awaited after receiving any mutation response / общий коллбэк, ожидаемый после получения любого ответа на мутацию
 * @param actionSuccess common callback awaited after receiving a successful mutation response / общий коллбэк, ожидаемый после получения успешного ответа на мутацию
 * @param actionError common callback awaited after receiving an error mutation response / общий коллбэк, ожидаемый после получения ошибочного ответа на мутацию
 * @param apiInstance API instance for requests (defaults to Api.getItem()) / экземпляр API для выполнения запроса
 *
 * @returns reactive API management interface / реактивный интерфейс управления API
 *
 * @note This hook is recommended to be used in tandem with `executeUse` for centralized state management.
 * By wrapping `useApiManagementRef` in `executeUseProvide` or `executeUseGlobal`, you can ensure
 * a single source of truth across the component tree or the entire application.
 *
 * Рекомендуется использовать этот хук в тандеме с `executeUse` для централизованного управления состоянием.
 * Обернув `useApiManagementRef` в `executeUseProvide` или `executeUseGlobal`, вы обеспечите
 * единый источник истины в дереве компонентов или во всем приложении.
 *
 * @remarks
 * Data formatting guidelines for `formattersOptions`:
 * - **Recommended for formatting:** Numbers that represent values (prices, counts), dates, currency, units, and statuses.
 * - **Not recommended for formatting:** Technical identifiers such as ID, UUID, account numbers (if used for logic), types, or internal codes.
 *
 * Рекомендации по форматированию данных для `formattersOptions`:
 * - **Рекомендуется для форматирования:** Числа, представляющие значения (цены, количества), даты, валюта, единицы измерения и статусы.
 * - **Не рекомендуется для форматирования:** Технические идентификаторы, такие как ID, UUID, номера счетов (если они используются для логики), типы или внутренние коды.
 *
 * @example
 * // 1. Comprehensive API orchestration / Комплексная оркестрация API
 * const productId = ref<number>()
 *
 * // PUT and DELETE take a reactive path, not a function / PUT и DELETE принимают реактивный путь, а не функцию
 * const productPath = computed(() => productId.value ? `/api/v1/products/${productId.value}` : undefined)
 *
 * const products = useApiManagementRef(
 *   {
 *     path: '/api/v1/products',
 *     skeleton: () => Array(5).fill({ id: 0, name: 'Loading...', price: 0, createdAt: '' })
 *   },
 *   {
 *     // Formatters add `priceFormat` and `createdAtFormat` / Форматтеры добавляют `priceFormat` и `createdAtFormat`
 *     price: { type: FormattersType.currency, options: { options: 'USD' } },
 *     createdAt: { type: FormattersType.date, options: { type: 'date' } }
 *   },
 *   {
 *     // Client-side search setup / Настройка поиска на стороне клиента
 *     columns: ['name', 'category']
 *   },
 *   { path: '/api/v1/products' }, // POST (create)
 *   { path: productPath }, // PUT (update)
 *   { path: productPath } // DELETE (remove)
 * )
 *
 * // Accessing data / Доступ к данным:
 * // products.list.value -> formatted and searched list / отформатированный список с учётом поиска
 * // await products.sendPost({ name: 'New Product', price: 100 })
 * // productId.value = 7
 * // await products.sendPut({ price: 120 })
 */
export function useApiManagementRef<
  Return extends ApiManagementValue,
  FormattersOptions extends FormattersOptionsList,
  Post extends Record<string, any>,
  Put extends Record<string, any>,
  Delete extends Record<string, any>,
  Type extends ApiManagementValue = Return,
  Item extends ArrayToItem<Return> = ArrayToItem<Return>,
  ItemFormatters extends FormattersListColumns<Item, FormattersOptions>[number] = FormattersListColumns<Item, FormattersOptions>[number],
  Columns extends SearchColumns<ItemFormatters> = []
>(
  propsGet: ApiManagementGet<Return, Type>,
  formattersOptions?: FormattersOptions,
  searchOptions?: ApiManagementSearch<Item, Columns>,
  postRequest?: ApiManagementRequest<Post>,
  putRequest?: ApiManagementRequest<Put>,
  deleteRequest?: ApiManagementRequest<Delete>,
  action?: () => Promise<void> | void,
  actionSuccess?: () => Promise<void> | void,
  actionError?: () => Promise<void> | void,
  apiInstance?: ApiInstance
) {
  const {
    path,
    options,
    reactivity,
    conditions,
    transformation,
    validateResponseContract,
    errorContract,
    typeData,
    unmounted,
    skeleton
  } = propsGet

  /** Formatters reference / Ссылка на форматтеры */
  let formatters: ReturnType<typeof useFormattersRef<FormattersOptions, Return>> | undefined
  /** Search reference / Ссылка на поиск */
  let search: ReturnType<typeof useSearchRef<Item, Columns>> | undefined

  /** POST request reference / Ссылка на POST запрос */
  let postItem: ReturnType<typeof useApiPost<Post>> | undefined
  /** PUT request reference / Ссылка на PUT запрос */
  let putItem: ReturnType<typeof useApiPut<Put>> | undefined
  /** DELETE request reference / Ссылка на DELETE запрос */
  let deleteItem: ReturnType<typeof useApiDelete<Delete>> | undefined

  /** Main GET request / Основной GET запрос */
  const request = useApiRef<Return, Type>(
    path,
    options,
    reactivity,
    conditions,
    transformation,
    validateResponseContract,
    errorContract,
    unmounted,
    apiInstance
  )

  /** Is valid data / Валидность данных */
  const isValid = computed<boolean>(() => {
    if (typeData === undefined) {
      return true
    }

    const data = request.getItem()

    return data !== undefined && typeData(data)
  })

  /** Reactive data with fallback to skeleton / Реактивные данные с фолбеком на скелетон */
  const data = computed(() => {
    request.init()

    if (
      request.isStarting()
      && skeleton
    ) {
      return skeleton()
    }

    return request.data.value
  })

  if (formattersOptions) {
    formatters = useFormattersRef<FormattersOptions, Return>(
      data,
      formattersOptions
    )
  }

  if (searchOptions) {
    /** Target data for search / Целевые данные для поиска */
    const dataForSearch = computed(() => {
      const list = formatters?.listFormat.value ?? request.data.value

      if (Array.isArray(list)) {
        return list
      }

      return undefined
    })

    search = useSearchRef<Item, Columns>(
      dataForSearch,
      searchOptions.columns,
      searchOptions.value,
      searchOptions.options
    )
  }

  if (
    postRequest
    || putRequest
    || deleteRequest
  ) {
    /**
     * Awaits common mutation callbacks, then starts a background GET refresh on success.
     *
     * Ожидает общие колбэки мутации, затем при успехе запускает фоновое обновление GET.
     * @param data response data / данные ответа
     * @returns callback completion / завершение колбэка
     */
    const actionRequest = async (data: ApiData): Promise<void> => {
      await action?.()

      if (isApiSuccess(data)) {
        await actionSuccess?.()

        request
          .reset()
          .then()
      } else {
        await actionError?.()
      }
    }

    /**
     * Wrapper for API action with callback execution.
     *
     * Обёртка для действия API с выполнением коллбэка.
     * @param action target action / целевое действие
     * @returns wrapped asynchronous callback / обёрнутый асинхронный колбэк
     */
    const getCallbackActionRequest = <Data>(
      action?: (data: Data | undefined) => Promise<void> | void
    ): ((data: Data | undefined) => Promise<void>) => {
      return async (data: Data | undefined) => {
        if (isFunction(action)) {
          await executePromise(action(data))
        }

        return actionRequest(data as ApiData)
      }
    }

    if (postRequest) {
      postItem = useApiPost<Post>({
        ...postRequest,
        action: getCallbackActionRequest(postRequest.action),
        apiInstance
      })
    }

    if (putRequest) {
      putItem = useApiPut<Put>({
        ...putRequest,
        action: getCallbackActionRequest(putRequest.action),
        apiInstance
      })
    }

    if (deleteRequest) {
      deleteItem = useApiDelete<Delete>({
        ...deleteRequest,
        action: getCallbackActionRequest(deleteRequest.action),
        apiInstance
      })
    }
  }

  /** List data (Computed) / Данные списка (Computed) */
  const list = computed<
    typeof search extends undefined ? (
      typeof formatters extends undefined ? (ApiData<Return> | undefined) : FormattersReturn<Return, FormattersOptions>
    ) : SearchFormatList<typeof formatters extends undefined ? Item : ItemFormatters, Columns>
  >(() => {
    if (isValid.value) {
      if (
        search
        && Array.isArray(request.data.value)
      ) {
        return search.listSearch.value as any
      }

      if (formatters) {
        return formatters.listFormat.value
      }
    }

    return data.value
  })

  return {
    /** Whether data passed the `typeData` check / `true`, если данные прошли проверку `typeData` */
    isValid,
    /** Status of response contract validation / Статус валидации контракта ответа */
    isResponseContractValid: request.isResponseContractValid,
    /** Result of response validation / Результат валидации ответа */
    responseValidationResult: request.responseValidationResult,

    /** Processed data array (supports Skeleton, formatters, and search) / Обработанный массив данных (поддерживает Skeleton, форматтеры и поиск) */
    list,
    /** Raw reactive data from `useApiRef` / «Сырые» реактивные данные из `useApiRef` */
    get data(): ComputedRef<ApiData<Return> | undefined> {
      return request.data
    },

    /** Current error from request / Текущая ошибка ответа */
    errorItem: request.errorItem,

    /** Current number of items in `list` (changes with search) / Текущее количество элементов в `list` (меняется при поиске) */
    get length(): ComputedRef<number> {
      if (search) {
        return search.length
      }

      return request.length
    },
    /** Total number of items in raw `data` / Общее количество элементов в исходном `data` */
    lengthData: request.length,

    /** Initial loading flag (true when no data yet) / Флаг первичной загрузки (когда данных еще нет) */
    starting: request.starting,
    /** Active read process flag / Флаг активного процесса чтения данных */
    reading: request.reading,

    /** Loading state for the main GET request / Общее состояние загрузки главного GET-запроса */
    loading: request.loading,
    /** Loading state during search processing / Состояние загрузки в процессе поиска */
    loadingSearch: search?.loading,
    /** Loading state for POST mutation / Состояние загрузки для POST мутации */
    loadingPost: postItem?.loading,
    /** Loading state for PUT mutation / Состояние загрузки для PUT мутации */
    loadingPut: putItem?.loading,
    /** Loading state for DELETE mutation / Состояние загрузки для DELETE мутации */
    loadingDelete: deleteItem?.loading,

    /** Whether search is currently active / Активен ли поиск (есть ли поисковый запрос) */
    isSearch: search?.isSearch,
    /** Reactive search string (Proxy to `searchOptions.value`) / Реактивная строка поиска (Proxy к переданному `searchOptions.value`) */
    search: search?.search as Ref<string>,

    /**
     * Manual initialization
     *
     * Ручная инициализация
     */
    init: request.init,
    /**
     * SSR initialization
     *
     * Инициализация SSR
     */
    initSsr: request.initSsr,
    /**
     * Force reset the GET request and clear state.
     *
     * Принудительный перезапуск GET-запроса и очистка состояния.
     */
    reset: request.reset,
    /**
     * Abort the current network request.
     *
     * Прекращение текущего сетевого запроса.
     */
    abort: request.abort,

    /**
     * Execute POST mutation request.
     *
     * Выполнить POST запрос мутации.
     * @param request request data / данные запроса
     * @returns mutation response / ответ мутации
     */
    sendPost: async (request?: ApiFetch['request']): Promise<Post | undefined> => await postItem?.send(request),
    /**
     * Execute PUT mutation request.
     *
     * Выполнить PUT запрос мутации.
     * @param request request data / данные запроса
     * @returns mutation response / ответ мутации
     */
    sendPut: async (request?: ApiFetch['request']): Promise<Put | undefined> => await putItem?.send(request),
    /**
     * Execute DELETE mutation request.
     *
     * Выполнить DELETE запрос мутации.
     * @param request request data / данные запроса
     * @returns mutation response / ответ мутации
     */
    sendDelete: async (request?: ApiFetch['request']): Promise<Delete | undefined> => await deleteItem?.send(request)
  }
}
