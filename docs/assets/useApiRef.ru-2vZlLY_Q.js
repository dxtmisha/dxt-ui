import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useApiRef - Работа с запросами`}),`
`,c.jsx(t.h1,{id:`useapiref`,children:c.jsx(t.code,{children:`useApiRef`})}),`
`,c.jsx(t.p,{children:`Composable для удобной работы с API-запросами во Vue-компонентах. Возвращает реактивные данные, флаги состояния и методы управления загрузкой.`}),`
`,c.jsx(t.h2,{id:`особенности`,children:`Особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивая инициализация`}),`: Запрос и наблюдение за зависимостями (watchers) инициализируются только при первом обращении к данным (`,c.jsx(t.code,{children:`data`}),` или `,c.jsx(t.code,{children:`item`}),`). Это позволяет объявлять `,c.jsx(t.code,{children:`useApiRef`}),` без немедленной нагрузки на сеть и процессор.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Глобальная область видимости (Eternal)`}),`: Если параметр `,c.jsx(t.code,{children:`unmounted`}),` установлен в `,c.jsx(t.code,{children:`false`}),`, реактивность выносится в `,c.jsx(t.code,{children:`EffectScopeGlobal`}),`. Это гарантирует, что запросы продолжат обновляться даже после размонтирования компонента, который их создал.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: RefOrNormal<string | undefined>`}),` — путь к endpoint (может быть реактивным `,c.jsx(t.code,{children:`Ref`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ApiOptions`}),` — опции запроса (объект `,c.jsx(t.code,{children:`ApiFetch`}),` или строка с именем метода).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reactivity?: boolean`}),` — автоматически перезапускать запрос при изменении `,c.jsx(t.code,{children:`path`}),`, `,c.jsx(t.code,{children:`options`}),` или локали. По умолчанию: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`conditions?: RefType<boolean>`}),` — реактивное условие выполнения. Если `,c.jsx(t.code,{children:`false`}),` — запрос не выполняется, данные сбрасываются.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformation?: (data: T, isResponseContractValid?: ApiDataValidation) => ApiData<R>`}),` — функция преобразования ответа перед сохранением в `,c.jsx(t.code,{children:`data`}),`. Получает вторым аргументом результат валидации контракта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validateResponseContract?: (data: T) => ApiDataValidation`}),` — функция для проверки контракта данных ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorContract?: ApiErrorStorageList`}),` — хранилище контрактов ошибок ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unmounted?: boolean`}),` — если `,c.jsx(t.code,{children:`true`}),` (по умолчанию), данные сбрасываются и watcher останавливается при размонтировании компонента. При `,c.jsx(t.code,{children:`false`}),` используется `,c.jsx(t.code,{children:`EffectScopeGlobal`}),` для фоновой работы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiInstance?: ApiInstance`}),` — Экземпляр API, используемый для выполнения запроса. По умолчанию `,c.jsx(t.code,{children:`Api.getItem()`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Возвращает (`,c.jsx(t.code,{children:`UseApiRef<R>`}),`):`]})}),`
`,c.jsx(t.p,{children:`Реактивные состояния:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: ComputedRef<ApiData<R> | undefined>`}),` — Ссылка на загруженные данные (Computed). Инициирует `,c.jsx(t.strong,{children:`ленивую инициализацию`}),` (запрос и watcher) при первым обращении.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: Ref<ApiData<R> | undefined>`}),` — Прямая ссылка на данные (Ref). Также инициирует ленивую инициализацию при доступе.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isResponseContractValid: ComputedRef<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),`, если контракт ответа валиден (статус `,c.jsx(t.code,{children:`success`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`responseValidationResult: ComputedRef<ApiDataValidation | undefined>`}),` — полный объект результата валидации контракта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorItem: ComputedRef<ApiErrorItem | undefined>`}),` — текущий объект ошибки, если запрос не удался.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`starting: ComputedRef<boolean>`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если данные еще ни разу не запрашивались или находятся в процессе получения первой порции данных (`,c.jsx(t.code,{children:`data`}),` еще `,c.jsx(t.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loading: Ref<boolean>`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если в данный момент выполняется любой сетевой запрос (первичный или последующий `,c.jsx(t.code,{children:`reset`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reading: Ref<boolean>`}),` — Флаг активного процесса чтения/обработки данных.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Методы:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isStarting(): boolean`}),` — Синхронный метод, возвращающий текущее значение флага `,c.jsx(t.code,{children:`starting`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isLoading(): boolean`}),` — Синхронный метод, возвращающий текущее значение флага `,c.jsx(t.code,{children:`loading`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isReading(): boolean`}),` — Синхронный метод, возвращающий текущее значение флага `,c.jsx(t.code,{children:`reading`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): ApiData<R> | undefined`}),` — Метод для получения текущего значения `,c.jsx(t.code,{children:`data`}),` без создания реактивной зависимости.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Метод для явной инициализации запроса и watchers. Вызывается автоматически при первом обращении к `,c.jsx(t.code,{children:`data`}),` или `,c.jsx(t.code,{children:`item`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initSsr(): void`}),` — Метод для инициализации на стороне сервера. Использует `,c.jsx(t.code,{children:`onServerPrefetch`}),` для выполнения запроса во время SSR.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): Promise<void>`}),` — Асинхронный метод для принудительного перезапуска запроса. Отменяет текущий активный запрос (если есть) и инициирует новый.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stop(): void`}),` — Останавливает наблюдение за реактивными зависимостями и сбрасывает `,c.jsx(t.code,{children:`data`}),` в `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abort(): void`}),` — Вызывает отмену текущего HTTP-запроса через внутренний `,c.jsx(t.code,{children:`AbortController`}),`, сохраняя при этом уже загруженные данные в `,c.jsx(t.code,{children:`data`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ленивая-инициализация-lazy-loading`,children:`Ленивая инициализация (Lazy Loading)`}),`
`,c.jsxs(t.p,{children:[`Запрос и механизмы слежения за изменениями `,c.jsx(t.strong,{children:`не запускаются`}),` непосредственно при вызове `,c.jsx(t.code,{children:`useApiRef`}),`. Они активируются только при обращении к `,c.jsx(t.code,{children:`data`}),`, `,c.jsx(t.code,{children:`item`}),` или вызове `,c.jsx(t.code,{children:`init()`}),`. Это позволяет оптимизировать производительность setup-скриптов.`]}),`
`,c.jsx(t.h2,{id:`общий-источник-перезагрузки-запросов`,children:`Общий источник перезагрузки запросов`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setApiRefGlobalWatchSource(source)`}),` однократно регистрирует дополнительный ref или computed до инициализации запросов. В браузере изменения этого источника перезапускают `,c.jsx(t.code,{children:`useApiRef`}),`, в том числе при `,c.jsx(t.code,{children:`reactivity: false`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Значение источника не используется как условие: `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`undefined`}),` и другие значения не блокируют запрос, кеш или SSR. Разрешение запроса определяется его локальным `,c.jsx(t.code,{children:`conditions`}),` и наличием `,c.jsx(t.code,{children:`path`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Старое имя `,c.jsx(t.code,{children:`setApiRefGlobalConditions`}),` сохранено для совместимости и помечено `,c.jsx(t.code,{children:`@deprecated`}),`. Используйте `,c.jsx(t.code,{children:`setApiRefGlobalWatchSource`}),`.`]}),`
`,c.jsx(t.h2,{id:`ssr-server-side-rendering`,children:`SSR (Server-Side Rendering)`}),`
`,c.jsxs(t.p,{children:[`Для корректной работы на стороне сервера (SSR) необходимо использовать метод `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`initSsr()`})}),`.`]}),`
`,c.jsxs(t.h3,{id:`метод-initssr`,children:[`Метод `,c.jsx(t.code,{children:`initSsr()`})]}),`
`,c.jsxs(t.p,{children:[`При вызове в `,c.jsx(t.code,{children:`setup()`}),` компонента гарантирует, что данные будут загружены на сервере перед рендерингом страницы, а на клиенте подставятся мгновенно.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const { data, initSsr } = useApiRef('path/to/api')

// Вызываем для поддержки SSR
initSsr()
`})}),`
`,c.jsxs(t.h3,{id:`автоматизация-через-asyncref`,children:[`Автоматизация через `,c.jsx(t.code,{children:`AsyncRef`})]}),`
`,c.jsxs(t.p,{children:[`Чтобы не вызывать `,c.jsx(t.code,{children:`initSsr()`}),` вручную, можно использовать асинхронную версию композабла — `,c.jsx(t.a,{href:`./useApiAsyncRef.ru.mdx`,children:c.jsx(t.strong,{children:c.jsx(t.code,{children:`useApiAsyncRef`})})}),`. Он автоматически вызывает `,c.jsx(t.code,{children:`initSsr()`}),` при создании.`]}),`
`,c.jsx(t.h2,{id:`объект-apioptions`,children:`Объект ApiOptions`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiOptions`}),` — может принимать строку с названием `,c.jsx(t.code,{children:`method`}),` (например, `,c.jsx(t.code,{children:`'GET'`}),`) или объект типа `,c.jsx(t.code,{children:`ApiFetch`}),`. Поля объекта `,c.jsx(t.code,{children:`ApiFetch`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: string`}),` — путь к endpoint-скрипту относительно базового URL (например: `,c.jsx(t.code,{children:`'users/list'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pathFull?: string`}),` — полный URL запроса. Если указан, игнорирует `,c.jsx(t.code,{children:`api`}),` и `,c.jsx(t.code,{children:`path`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`api?: boolean`}),` — добавлять ли базовый URL перед `,c.jsx(t.code,{children:`path`}),`. По умолчанию: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method?: ApiMethod`}),` — HTTP-метод (`,c.jsx(t.code,{children:`'GET'`}),`, `,c.jsx(t.code,{children:`'POST'`}),`, `,c.jsx(t.code,{children:`'PUT'`}),`, `,c.jsx(t.code,{children:`'DELETE'`}),`). По умолчанию: `,c.jsx(t.code,{children:`'GET'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request?: FormData | Record<string, any> | string`}),` — тело запроса (для POST/PUT) или query-параметры (для GET). Передается как JSON или `,c.jsx(t.code,{children:`FormData`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string> | null`}),` — дополнительные заголовки запроса. `,c.jsx(t.code,{children:`null`}),` — отключить все заголовки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — значение `,c.jsx(t.code,{children:`Content-Type`}),`. По умолчанию: `,c.jsx(t.code,{children:`'application/json;charset=UTF-8'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`auth?: boolean`}),` — добавить заголовки аутентификации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toData?: boolean`}),` — если `,c.jsx(t.code,{children:`true`}),`, автоматически разворачивает `,c.jsx(t.code,{children:`data`}),` из обертки `,c.jsx(t.code,{children:`{ data: ... }`}),`. По умолчанию: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hideError?: boolean`}),` — подавляет вывод ошибок в `,c.jsx(t.code,{children:`console.error`}),` при сбое. По умолчанию: `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`globalPreparation?: boolean`}),` — запускать ли глобальный хук `,c.jsx(t.code,{children:`setPreparation`}),` до этого запроса. По умолчанию: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`globalEnd?: boolean`}),` — запускать ли глобальный хук `,c.jsx(t.code,{children:`setEnd`}),` после ответа. По умолчанию: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`queryReturn?: (query: Response) => Promise<any>`}),` — обработчик ответа вместо стандартного чтения JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init?: RequestInit`}),` — дополнительные опции для нативного `,c.jsx(t.code,{children:`fetch()`}),` (CORS, режим кеша и др.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controller?: AbortController`}),` — контроллер для отмены запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`retry?: number`}),` — количество повторных попыток при сбое.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { computed, ref } from 'vue'
import { useApiRef, setApiRefGlobalWatchSource } from '@dxtmisha/functional'

const userId = ref('123')
const refreshVersion = ref(0)

// Изменение счётчика перезапускает все инициализированные запросы
setApiRefGlobalWatchSource(refreshVersion)

const {
  data: user,
  starting,
  loading,
  reading,
  getItem,
  reset,
  stop,
  abort
} = useApiRef(
  computed(() => \`users/\${userId.value}\`),
  { method: 'GET' },
  true // Реактивно перезапускать при изменении userId
)

// Проверка состояния без реактивности
console.log(getItem()) // undefined до первого обращения к data

// Принудительная перезагрузка
await reset()

// Отмена запроса (без сброса данных)
abort()

// Остановка слежения (сбрасывает данные)
stop()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};