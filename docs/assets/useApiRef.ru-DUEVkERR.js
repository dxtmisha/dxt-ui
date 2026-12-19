import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Composables/useApiRef - Работа с запросами`}),`
`,c.jsx(n.h1,{id:`useapiref`,children:c.jsx(n.code,{children:`useApiRef`})}),`
`,c.jsx(n.p,{children:`Composable для удобной работы с API-запросами во Vue-компонентах. Возвращает реактивные данные, флаги состояния и методы управления загрузкой.`}),`
`,c.jsx(n.h2,{id:`особенности`,children:`Особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивая инициализация`}),`: Запрос и наблюдение за зависимостями (watchers) инициализируются только при первом обращении к данным (`,c.jsx(n.code,{children:`data`}),` или `,c.jsx(n.code,{children:`item`}),`). Это позволяет объявлять `,c.jsx(n.code,{children:`useApiRef`}),` без немедленной нагрузки на сеть и процессор.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Глобальная область видимости (Eternal)`}),`: Если параметр `,c.jsx(n.code,{children:`unmounted`}),` установлен в `,c.jsx(n.code,{children:`false`}),`, реактивность выносится в `,c.jsx(n.code,{children:`EffectScopeGlobal`}),`. Это гарантирует, что запросы продолжат обновляться даже после размонтирования компонента, который их создал.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: RefOrNormal<string | undefined>`}),` — путь к endpoint (может быть реактивным `,c.jsx(n.code,{children:`Ref`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ApiOptions`}),` — опции запроса (объект `,c.jsx(n.code,{children:`ApiFetch`}),` или строка с именем метода).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reactivity?: boolean`}),` — автоматически перезапускать запрос при изменении `,c.jsx(n.code,{children:`path`}),`, `,c.jsx(n.code,{children:`options`}),` или локали. По умолчанию: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`conditions?: RefType<boolean>`}),` — реактивное условие выполнения. Если `,c.jsx(n.code,{children:`false`}),` — запрос не выполняется, данные сбрасываются.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformation?: (data: T, isResponseContractValid?: ApiDataValidation) => ApiData<R>`}),` — функция преобразования ответа перед сохранением в `,c.jsx(n.code,{children:`data`}),`. Получает вторым аргументом результат валидации контракта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validateResponseContract?: (data: T) => ApiDataValidation`}),` — функция для проверки контракта данных ответа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorContract?: ApiErrorStorageList`}),` — хранилище контрактов ошибок ответа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unmounted?: boolean`}),` — если `,c.jsx(n.code,{children:`true`}),` (по умолчанию), данные сбрасываются и watcher останавливается при размонтировании компонента. При `,c.jsx(n.code,{children:`false`}),` используется `,c.jsx(n.code,{children:`EffectScopeGlobal`}),` для фоновой работы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiInstance?: ApiInstance`}),` — Экземпляр API, используемый для выполнения запроса. По умолчанию `,c.jsx(n.code,{children:`Api.getItem()`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Возвращает (`,c.jsx(n.code,{children:`UseApiRef<R>`}),`):`]})}),`
`,c.jsx(n.p,{children:`Реактивные состояния:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: ComputedRef<ApiData<R> | undefined>`}),` — Ссылка на загруженные данные (Computed). Инициирует `,c.jsx(n.strong,{children:`ленивую инициализацию`}),` (запрос и watcher) при первым обращении.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: Ref<ApiData<R> | undefined>`}),` — Прямая ссылка на данные (Ref). Также инициирует ленивую инициализацию при доступе.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isResponseContractValid: ComputedRef<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),`, если контракт ответа валиден (статус `,c.jsx(n.code,{children:`success`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`responseValidationResult: ComputedRef<ApiDataValidation | undefined>`}),` — полный объект результата валидации контракта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorItem: ComputedRef<ApiErrorItem | undefined>`}),` — текущий объект ошибки, если запрос не удался.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`starting: ComputedRef<boolean>`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если данные еще ни разу не запрашивались или находятся в процессе получения первой порции данных (`,c.jsx(n.code,{children:`data`}),` еще `,c.jsx(n.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loading: Ref<boolean>`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если в данный момент выполняется любой сетевой запрос (первичный или последующий `,c.jsx(n.code,{children:`reset`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reading: Ref<boolean>`}),` — Флаг активного процесса чтения/обработки данных.`]}),`
`]}),`
`,c.jsx(n.p,{children:`Методы:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isStarting(): boolean`}),` — Синхронный метод, возвращающий текущее значение флага `,c.jsx(n.code,{children:`starting`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isLoading(): boolean`}),` — Синхронный метод, возвращающий текущее значение флага `,c.jsx(n.code,{children:`loading`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isReading(): boolean`}),` — Синхронный метод, возвращающий текущее значение флага `,c.jsx(n.code,{children:`reading`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): ApiData<R> | undefined`}),` — Метод для получения текущего значения `,c.jsx(n.code,{children:`data`}),` без создания реактивной зависимости.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Метод для явной инициализации запроса и watchers. Вызывается автоматически при первом обращении к `,c.jsx(n.code,{children:`data`}),` или `,c.jsx(n.code,{children:`item`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initSsr(): void`}),` — Метод для инициализации на стороне сервера. Использует `,c.jsx(n.code,{children:`onServerPrefetch`}),` для выполнения запроса во время SSR.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): Promise<void>`}),` — Асинхронный метод для принудительного перезапуска запроса. Отменяет текущий активный запрос (если есть) и инициирует новый.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stop(): void`}),` — Останавливает наблюдение за реактивными зависимостями и сбрасывает `,c.jsx(n.code,{children:`data`}),` в `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abort(): void`}),` — Вызывает отмену текущего HTTP-запроса через внутренний `,c.jsx(n.code,{children:`AbortController`}),`, сохраняя при этом уже загруженные данные в `,c.jsx(n.code,{children:`data`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ленивая-инициализация-lazy-loading`,children:`Ленивая инициализация (Lazy Loading)`}),`
`,c.jsxs(n.p,{children:[`Запрос и механизмы слежения за изменениями `,c.jsx(n.strong,{children:`не запускаются`}),` непосредственно при вызове `,c.jsx(n.code,{children:`useApiRef`}),`. Они активируются только при обращении к `,c.jsx(n.code,{children:`data`}),`, `,c.jsx(n.code,{children:`item`}),` или вызове `,c.jsx(n.code,{children:`init()`}),`. Это позволяет оптимизировать производительность setup-скриптов.`]}),`
`,c.jsx(n.h2,{id:`общий-источник-перезагрузки-запросов`,children:`Общий источник перезагрузки запросов`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setApiRefGlobalWatchSource(source)`}),` однократно регистрирует дополнительный ref или computed до инициализации запросов. В браузере изменения этого источника перезапускают `,c.jsx(n.code,{children:`useApiRef`}),`, в том числе при `,c.jsx(n.code,{children:`reactivity: false`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Значение источника не используется как условие: `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`undefined`}),` и другие значения не блокируют запрос, кеш или SSR. Разрешение запроса определяется его локальным `,c.jsx(n.code,{children:`conditions`}),` и наличием `,c.jsx(n.code,{children:`path`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Старое имя `,c.jsx(n.code,{children:`setApiRefGlobalConditions`}),` сохранено для совместимости и помечено `,c.jsx(n.code,{children:`@deprecated`}),`. Используйте `,c.jsx(n.code,{children:`setApiRefGlobalWatchSource`}),`.`]}),`
`,c.jsx(n.h2,{id:`ssr-server-side-rendering`,children:`SSR (Server-Side Rendering)`}),`
`,c.jsxs(n.p,{children:[`Для корректной работы на стороне сервера (SSR) необходимо использовать метод `,c.jsx(n.strong,{children:c.jsx(n.code,{children:`initSsr()`})}),`.`]}),`
`,c.jsxs(n.h3,{id:`метод-initssr`,children:[`Метод `,c.jsx(n.code,{children:`initSsr()`})]}),`
`,c.jsxs(n.p,{children:[`При вызове в `,c.jsx(n.code,{children:`setup()`}),` компонента гарантирует, что данные будут загружены на сервере перед рендерингом страницы, а на клиенте подставятся мгновенно.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const { data, initSsr } = useApiRef('path/to/api')

// Вызываем для поддержки SSR
initSsr()
`})}),`
`,c.jsxs(n.h3,{id:`автоматизация-через-asyncref`,children:[`Автоматизация через `,c.jsx(n.code,{children:`AsyncRef`})]}),`
`,c.jsxs(n.p,{children:[`Чтобы не вызывать `,c.jsx(n.code,{children:`initSsr()`}),` вручную, можно использовать асинхронную версию композабла — `,c.jsx(n.a,{href:`./useApiAsyncRef.ru.mdx`,children:c.jsx(n.strong,{children:c.jsx(n.code,{children:`useApiAsyncRef`})})}),`. Он автоматически вызывает `,c.jsx(n.code,{children:`initSsr()`}),` при создании.`]}),`
`,c.jsx(n.h2,{id:`объект-apioptions`,children:`Объект ApiOptions`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiOptions`}),` — может принимать строку с названием `,c.jsx(n.code,{children:`method`}),` (например, `,c.jsx(n.code,{children:`'GET'`}),`) или объект типа `,c.jsx(n.code,{children:`ApiFetch`}),`. Поля объекта `,c.jsx(n.code,{children:`ApiFetch`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: string`}),` — путь к endpoint-скрипту относительно базового URL (например: `,c.jsx(n.code,{children:`'users/list'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pathFull?: string`}),` — полный URL запроса. Если указан, игнорирует `,c.jsx(n.code,{children:`api`}),` и `,c.jsx(n.code,{children:`path`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`api?: boolean`}),` — добавлять ли базовый URL перед `,c.jsx(n.code,{children:`path`}),`. По умолчанию: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method?: ApiMethod`}),` — HTTP-метод (`,c.jsx(n.code,{children:`'GET'`}),`, `,c.jsx(n.code,{children:`'POST'`}),`, `,c.jsx(n.code,{children:`'PUT'`}),`, `,c.jsx(n.code,{children:`'DELETE'`}),`). По умолчанию: `,c.jsx(n.code,{children:`'GET'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request?: FormData | Record<string, any> | string`}),` — тело запроса (для POST/PUT) или query-параметры (для GET). Передается как JSON или `,c.jsx(n.code,{children:`FormData`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string> | null`}),` — дополнительные заголовки запроса. `,c.jsx(n.code,{children:`null`}),` — отключить все заголовки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — значение `,c.jsx(n.code,{children:`Content-Type`}),`. По умолчанию: `,c.jsx(n.code,{children:`'application/json;charset=UTF-8'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`auth?: boolean`}),` — добавить заголовки аутентификации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toData?: boolean`}),` — если `,c.jsx(n.code,{children:`true`}),`, автоматически разворачивает `,c.jsx(n.code,{children:`data`}),` из обертки `,c.jsx(n.code,{children:`{ data: ... }`}),`. По умолчанию: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hideError?: boolean`}),` — подавляет вывод ошибок в `,c.jsx(n.code,{children:`console.error`}),` при сбое. По умолчанию: `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`globalPreparation?: boolean`}),` — запускать ли глобальный хук `,c.jsx(n.code,{children:`setPreparation`}),` до этого запроса. По умолчанию: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`globalEnd?: boolean`}),` — запускать ли глобальный хук `,c.jsx(n.code,{children:`setEnd`}),` после ответа. По умолчанию: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`queryReturn?: (query: Response) => Promise<any>`}),` — обработчик ответа вместо стандартного чтения JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init?: RequestInit`}),` — дополнительные опции для нативного `,c.jsx(n.code,{children:`fetch()`}),` (CORS, режим кеша и др.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controller?: AbortController`}),` — контроллер для отмены запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`retry?: number`}),` — количество повторных попыток при сбое.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { computed, ref } from 'vue'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};