import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useApiManagementRef - Управление API`}),`
`,c.jsx(t.h1,{id:`useapimanagementref`,children:c.jsx(t.code,{children:`useApiManagementRef`})}),`
`,c.jsx(t.p,{children:`Мощный композабл для комплексной оркестрации API-запросов. Он централизованно управляет загрузкой данных (GET), форматированием списков, клиентским поиском и мутациями (POST, PUT, DELETE) через единый реактивный интерфейс.`}),`
`,c.jsx(t.h2,{id:`параметры`,children:`Параметры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`propsGet: ApiManagementGet<Return, Type>`}),` — настройки главного GET-запроса (path, reactivity, skeleton и т.д.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`formattersOptions?: FormattersOptions`}),` — опциональные правила для реактивного форматирования данных (`,c.jsx(t.code,{children:`useFormattersRef`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`searchOptions?: ApiManagementSearch<Item, Columns>`}),` — опциональные настройки для клиентского поиска по списку (`,c.jsx(t.code,{children:`useSearchRef`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`postRequest?: ApiManagementRequest<Post>`}),` — опциональные настройки для POST-запроса создания.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`putRequest?: ApiManagementRequest<Put>`}),` — опциональные настройки для PUT-запроса обновления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`deleteRequest?: ApiManagementRequest<Delete>`}),` — опциональные настройки для DELETE-запроса удаления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`action?: () => Promise<void> | void`}),` — Общий колбэк после получения любого ответа на мутацию, независимо от успешности.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`actionSuccess?: () => Promise<void> | void`}),` — Общий колбэк после получения успешного ответа на мутацию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`actionError?: () => Promise<void> | void`}),` — Общий колбэк после получения ошибочного ответа на мутацию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiInstance?: ApiInstance`}),` — Экземпляр API, используемый для выполнения запроса. По умолчанию `,c.jsx(t.code,{children:`Api.getItem()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Колбэки `,c.jsx(t.code,{children:`action`}),`, `,c.jsx(t.code,{children:`actionSuccess`}),` и `,c.jsx(t.code,{children:`actionError`}),` настраиваются отдельно в `,c.jsx(t.code,{children:`postRequest`}),`, `,c.jsx(t.code,{children:`putRequest`}),` и `,c.jsx(t.code,{children:`deleteRequest`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Методы `,c.jsx(t.code,{children:`sendPost`}),`, `,c.jsx(t.code,{children:`sendPut`}),` и `,c.jsx(t.code,{children:`sendDelete`}),` ожидают сначала `,c.jsx(t.code,{children:`action`}),` конкретной мутации, затем общий `,c.jsx(t.code,{children:`action`}),`. Пока колбэки выполняются, loading мутации остаётся активным. После общего колбэка успешный ответ запускает фоновое обновление GET; завершения этого GET методы `,c.jsx(t.code,{children:`send`}),` не ожидают. Если общий колбэк выбрасывает ошибку или возвращает отклонённый Promise, `,c.jsx(t.code,{children:`send`}),` возвращает `,c.jsx(t.code,{children:`undefined`}),` и завершает свой вызов. Loading остаётся активным, пока выполняются другие параллельные вызовы.`]}),`
`,c.jsx(t.h2,{id:`возвращает`,children:`Возвращает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isValid: ComputedRef<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),`, если данные прошли проверку `,c.jsx(t.code,{children:`typeData`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isResponseContractValid: ComputedRef<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),`, если данные ответа соответствуют определенному контракту.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`responseValidationResult: ComputedRef<ApiDataValidation | undefined>`}),` — подробный результат валидации контракта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: ComputedRef`}),` — обработанный массив данных. `,c.jsx(t.strong,{children:`Поддерживает Skeleton`}),`: если данные ещё не загружены и передан `,c.jsx(t.code,{children:`skeleton()`}),`, вернет заглушки. Учитывает фильтры поиска и форматтеры.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: ComputedRef<ApiData<Return> | undefined>`}),` — «сырые» реактивные данные из `,c.jsx(t.code,{children:`useApiRef`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorItem: ComputedRef<ApiErrorItem | undefined>`}),` — текущий объект ошибки, если запрос не удался.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`length: ComputedRef<number>`}),` — текущее количество элементов в `,c.jsx(t.code,{children:`list`}),` (динамически меняется при поиске).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lengthData: ComputedRef<number>`}),` — общее количество элементов в исходном `,c.jsx(t.code,{children:`data`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`starting: ComputedRef<boolean>`}),` — флаг первичной загрузки (когда данных еще нет).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reading: Ref<boolean>`}),` — флаг активного процесса чтения данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loading: Ref<boolean>`}),` — общее состояние загрузки главного GET-запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loadingSearch: Ref<boolean>`}),` — состояние загрузки в процессе поиска.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loadingPost / loadingPut / loadingDelete`}),` — состояния загрузки для каждой мутации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSearch: ComputedRef<boolean>`}),` — активен ли поиск (есть ли поисковый запрос).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search: Ref<string>`}),` — реактивная строка поиска (Proxy к переданному `,c.jsx(t.code,{children:`searchOptions.value`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sendPost / sendPut / sendDelete: (request?: ApiFetch['request']) => Promise<any>`}),` — методы для вызова мутаций.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init: () => void`}),` — метод для явной ручной инициализации запроса и наблюдения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initSsr: () => void`}),` — метод для инициализации на стороне сервера (SSR).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset: () => Promise<void>`}),` — принудительный перезапуск GET-запроса и очистка текущего состояния.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abort: () => void`}),` — прерывание текущего сетевого запроса.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`асинхронная-версия`,children:`Асинхронная версия`}),`
`,c.jsxs(t.p,{children:[`Для случаев, когда требуется немедленная (не ленивая) инициализация запроса (например, для SSR), используйте `,c.jsx(t.a,{href:`./useApiManagementAsyncRef.ru.mdx`,children:c.jsx(t.strong,{children:c.jsx(t.code,{children:`useApiManagementAsyncRef`})})}),`. Он автоматически вызывает `,c.jsx(t.code,{children:`initSsr()`}),` при создании.`]}),`
`,c.jsx(t.h2,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Return extends ApiManagementValue`}),` — тип данных, возвращаемых API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`FormattersOptions extends FormattersOptionsList`}),` — опциональные правила форматирования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Post / Put / Delete extends Record<string, any>`}),` — типы данных для соответствующих запросов мутации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Type extends ApiManagementValue = Return`}),` — тип исходных данных (до трансформации).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Item extends ArrayToItem<Return>`}),` — тип одного элемента из списка данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ItemFormatters extends FormattersListColumns<Item, FormattersOptions>[number]`}),` — тип элемента после применения форматировщиков.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Columns extends SearchColumns<ItemFormatters>`}),` — колонки, по которым производится поиск.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`как-с-ним-работать`,children:`Как с ним работать`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`useApiManagementRef`}),` — это центральный хаб для управления данными в CRUD-интерфейсах. Он объединяет сетевые запросы, локальный поиск и форматирование в единый автоматизированный цикл:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инициализация и Ленивость (Lazy Loading)`}),`: Хук не отправляет сетевой запрос немедленно. GET-запрос ставится в очередь только тогда, когда ваш компонент впервые обращается к свойству `,c.jsx(t.code,{children:`list`}),` или `,c.jsx(t.code,{children:`data`}),`. Это экономит ресурсы, если данные не всегда нужны на экране.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Мгновенный отклик (Skeleton)`}),`: Если вы передали функцию `,c.jsx(t.code,{children:`skeleton`}),`, то в момент начала загрузки `,c.jsx(t.code,{children:`list`}),` сразу вернет массив "заглушек". Это позволяет отрисовать структуру таблицы или списка до того, как придет первый байт данных, исключая "прыжки" интерфейса.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Умный список (`,c.jsx(t.code,{children:`list`}),`)`]}),`: Это основная точка взаимодействия. Свойство `,c.jsx(t.code,{children:`list`}),` автоматически переключается между:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Данными-скелетонами (при загрузке).`}),`
`,c.jsx(t.li,{children:`Результатами поиска (если введен поисковый запрос).`}),`
`,c.jsxs(t.li,{children:[`Отформатированными данными (если настроены `,c.jsx(t.code,{children:`formattersOptions`}),`).`]}),`
`,c.jsx(t.li,{children:`Исходными данными (если ничего из вышеперечисленного не применимо).`}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синхронизация Поиска и Форматов`}),`: Поиск выполняется по уже загруженным и, если необходимо, отформатированным данным. Это гарантирует, что пользователь найдет "Иванов Иван", даже если в исходном JSON эти данные пришли в разных полях. Поиск происходит на стороне клиента (Client-side), что дает мгновенный результат.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Цикл Мутаций и Авто-обновление`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`При вызове методов `,c.jsx(t.code,{children:`sendPost`}),`, `,c.jsx(t.code,{children:`sendPut`}),` или `,c.jsx(t.code,{children:`sendDelete`}),` хук отслеживает статус ответа.`]}),`
`,c.jsxs(t.li,{children:[`Если сервер вернул успех (проверка через `,c.jsx(t.code,{children:`isApiSuccess`}),`), хук `,c.jsx(t.strong,{children:`автоматически`}),` вызывает `,c.jsx(t.code,{children:`reset()`}),` для основного GET-запроса.`]}),`
`,c.jsx(t.li,{children:`Это приводит к повторной загрузке данных и обновлению всего списка. Таким образом, после удаления строки или добавления новой, ваш список всегда остается актуальным без написания лишнего кода.`}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Реактивность параметров`}),`: Если `,c.jsx(t.code,{children:`path`}),` или `,c.jsx(t.code,{children:`options`}),` (в `,c.jsx(t.code,{children:`propsGet`}),`) являются реактивными (Vue Ref), и вы установили `,c.jsx(t.code,{children:`reactivity: true`}),`, хук будет следить за их изменением и автоматически перезагружать данные при смене URL или параметров фильтрации.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ssr-и-инициализация`,children:`SSR и инициализация`}),`
`,c.jsxs(t.p,{children:[`Для обеспечения корректной работы `,c.jsx(t.strong,{children:`Server Side Rendering (SSR)`}),` рекомендуется использовать асинхронную версию `,c.jsx(t.a,{href:`./useApiManagementAsyncRef.ru.mdx`,children:c.jsx(t.strong,{children:c.jsx(t.code,{children:`useApiManagementAsyncRef`})})}),`. Она автоматически инициализирует запрос для предзагрузки на сервере.`]}),`
`,c.jsxs(t.p,{children:[`Если вы используете стандартный `,c.jsx(t.code,{children:`useApiManagementRef`}),`, вы можете вручную включить его в цикл SSR, вызвав `,c.jsx(t.code,{children:`initSsr()`}),` в `,c.jsx(t.code,{children:`setup()`}),` компонента. Это гарантирует, что данные будут загружены на стороне сервера.`]}),`
`,c.jsx(t.h2,{id:`архитектура`,children:`Архитектура`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`useApiManagementRef`}),` — это центральный оркестратор для CRUD-задач. Он объединяет четыре независимых хука (`,c.jsx(t.code,{children:`useApiRef`}),`, `,c.jsx(t.code,{children:`useFormattersRef`}),`, `,c.jsx(t.code,{children:`useSearchRef`}),` и мутации) в единую реактивную систему. Вместо управления десятками разрозненных состояний (загрузка, ошибки, данные, фильтры), разработчик описывает конфигурацию, а хук берет на себя синхронизацию их жизненных циклов.`]}),`
`,c.jsx(t.h2,{id:`типы-types`,children:`Типы (Types)`}),`
`,c.jsx(t.h3,{id:`apimanagementgetreturn-type`,children:c.jsx(t.code,{children:`ApiManagementGet<Return, Type>`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: string | Ref<string>`}),` — путь к API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ApiOptions`}),` — параметры запроса (метод, заголовки и т.д.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reactivity?: boolean`}),` — включить ли автоматическое обновление при изменении `,c.jsx(t.code,{children:`path`}),` или `,c.jsx(t.code,{children:`options`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`conditions?: Ref<boolean>`}),` — условие выполнения запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformation?: (data: Type, isResponseContractValid?: ApiDataValidation) => ApiData<Return>`}),` — функция трансформации данных после получения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validateResponseContract?: (data: Type) => ApiDataValidation`}),` — функция для проверки контракта данных ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorContract?: ApiErrorStorageList`}),` — хранилище контрактов ошибок ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`typeData?: (data: Return) => boolean`}),` — функция проверки данных, возвращающая boolean.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unmounted?: boolean`}),` — очищать ли данные после размонтирования компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skeleton?: () => Return`}),` — функция, возвращающая данные-заглушки во время загрузки.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`apimanagementsearcht-k`,children:c.jsx(t.code,{children:`ApiManagementSearch<T, K>`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`columns: K`}),` — список колонок для поиска.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: Ref<string>`}),` — реактивная строка поиска.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: SearchOptions`}),` — дополнительные настройки поиска.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`apimanagementrequestt-return`,children:c.jsx(t.code,{children:`ApiManagementRequest<T, Return>`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: string | Ref<string>`}),` — путь для запроса мутации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`action?: (data: Return | undefined) => Promise<void> | void`}),` — Колбэк после получения и обработки данных ответа, независимо от успешности.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`actionSuccess?: (data: Return) => Promise<void> | void`}),` — Колбэк для успешного ответа по проверке `,c.jsx(t.code,{children:`isApiSuccess`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`actionError?: (data: Return | undefined, error?: unknown) => Promise<void> | void`}),` — Колбэк для ошибочного ответа или результата валидации. При ошибке сети передаются `,c.jsx(t.code,{children:`(undefined, error)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformation?: (data: T) => Return`}),` — трансформация данных перед отправкой.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validateRequestContract?: (data: Request) => ApiDataValidation & Return`}),` — функция валидации контракта запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validateResponseContract?: (data: T) => ApiDataValidation & Return`}),` — функция валидации контракта ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorContract?: ApiErrorStorageList`}),` — хранилище контрактов ошибок ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toData?: boolean`}),` — оборачивать ли полезную нагрузку в свойство 'data'.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ApiOptions`}),` — дополнительные параметры запроса.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useApiManagementRef } from '@dxtmisha/functional'
import { FormattersType } from '@dxtmisha/functional-basic'

const searchVal = ref('')

const { 
  list, 
  loading, 
  sendPost, 
  sendDelete 
} = useApiManagementRef(
  // 1. GET Запрос
  { path: 'api/users', skeleton: () => [{ id: 0, name: 'Загрузка...' }] },
  // 2. Форматтеры
  {  price: { type: FormattersType.currency } },
  // 3. Поиск
  { columns: ['name'], value: searchVal },
  // 4. POST
  { path: 'api/users/create' },
  // 5. PUT (не используется)
  undefined,
  // 6. DELETE
  { path: 'api/users/delete' }
)

// Для создания пользователя:
// await sendPost({ data: { name: 'Новый' } })
// Будет вызван POST запрос, а затем таблица пользователей обновится автоматически!
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};