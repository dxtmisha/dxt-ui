import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useApiManagementAsyncRef - Асинхронная инициализация управления API`}),`
`,c.jsx(t.h1,{id:`useapimanagementasyncref`,children:c.jsx(t.code,{children:`useApiManagementAsyncRef`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`useApiManagementAsyncRef`}),` — это асинхронная обертка над `,c.jsx(t.a,{href:`./useApiManagementRef.ru.mdx`,children:c.jsx(t.code,{children:`useApiManagementRef`})}),`, которая выполняет немедленную инициализацию запроса.`]}),`
`,c.jsxs(t.p,{children:[`В отличие от стандартного `,c.jsx(t.code,{children:`useApiManagementRef`}),`, который инициализируется "лениво" (при первом обращении к списку или данным), этот метод вызывает `,c.jsx(t.code,{children:`initSsr()`}),` сразу при создании. Это делает его идеальным выбором для использования в SSR-окружении.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Немедленная инициализация`}),` — запускает процесс инициализации GET-запроса сразу при вызове хука.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка SSR`}),` — гарантирует, что данные будут загружены на сервере до рендеринга страницы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Полная функциональность Management`}),` — сохраняет все возможности `,c.jsx(t.code,{children:`useApiManagementRef`}),`, включая форматировщики, поиск и мутации.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`параметры`,children:`Параметры`}),`
`,c.jsxs(t.p,{children:[`Параметры полностью идентичны `,c.jsx(t.a,{href:`./useApiManagementRef.ru.mdx`,children:c.jsx(t.code,{children:`useApiManagementRef`})}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`propsGet: ApiManagementGet<Return, Type>`}),` — настройки главного GET-запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`formattersOptions?: FormattersOptions`}),` — правила форматирования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`searchOptions?: ApiManagementSearch<Item, Columns>`}),` — настройки поиска.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`postRequest / putRequest / deleteRequest`}),` — настройки мутаций.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`action?: () => Promise<void> | void`}),` — Общий колбэк после получения любого ответа на мутацию, независимо от успешности.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`actionSuccess?: () => Promise<void> | void`}),` — Общий колбэк после получения успешного ответа на мутацию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`actionError?: () => Promise<void> | void`}),` — Общий колбэк после получения ошибочного ответа на мутацию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiInstance?: ApiInstance`}),` — экземпляр API.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Колбэки `,c.jsx(t.code,{children:`action`}),`, `,c.jsx(t.code,{children:`actionSuccess`}),` и `,c.jsx(t.code,{children:`actionError`}),` настраиваются отдельно в `,c.jsx(t.code,{children:`postRequest`}),`, `,c.jsx(t.code,{children:`putRequest`}),` и `,c.jsx(t.code,{children:`deleteRequest`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Методы `,c.jsx(t.code,{children:`sendPost`}),`, `,c.jsx(t.code,{children:`sendPut`}),` и `,c.jsx(t.code,{children:`sendDelete`}),` ожидают сначала `,c.jsx(t.code,{children:`action`}),` конкретной мутации, затем общий `,c.jsx(t.code,{children:`action`}),`. Пока колбэки выполняются, loading мутации остаётся активным. После общего колбэка успешный ответ запускает фоновое обновление GET; завершения этого GET методы `,c.jsx(t.code,{children:`send`}),` не ожидают. Если общий колбэк выбрасывает ошибку или возвращает отклонённый Promise, `,c.jsx(t.code,{children:`send`}),` возвращает `,c.jsx(t.code,{children:`undefined`}),` и завершает свой вызов. Loading остаётся активным, пока выполняются другие параллельные вызовы.`]}),`
`,c.jsx(t.h2,{id:`возвращаемое-значение`,children:`Возвращаемое значение`}),`
`,c.jsxs(t.p,{children:[`Возвращает объект управления API. Состав возвращаемого значения полностью идентичен `,c.jsx(t.a,{href:`./useApiManagementRef.ru.mdx`,children:c.jsx(t.code,{children:`useApiManagementRef`})}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isValid: ComputedRef<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),`, если данные прошли проверку `,c.jsx(t.code,{children:`typeData`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isResponseContractValid: ComputedRef<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),`, если данные ответа соответствуют определенному контракту.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`responseValidationResult: ComputedRef<ApiDataValidation | undefined>`}),` — подробный результат валидации контракта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: ComputedRef`}),` — обработанный массив данных с поддержкой Skeleton, форматтеров и поиска.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: ComputedRef<ApiData<Return> | undefined>`}),` — «сырые» реактивные данные из `,c.jsx(t.code,{children:`useApiRef`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorItem: ComputedRef<ApiErrorItem | undefined>`}),` — текущий объект ошибки, если запрос не удался.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`length: ComputedRef<number>`}),` — текущее количество элементов в `,c.jsx(t.code,{children:`list`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`starting / loading / reading`}),` — флаги состояния запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loadingSearch / loadingPost / loadingPut / loadingDelete`}),` — состояния загрузки для поиска и мутаций.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSearch / search`}),` — статус поиска и реактивная строка поиска.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sendPost / sendPut / sendDelete`}),` — методы для выполнения мутаций.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset / abort`}),` — методы управления.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useApiManagementAsyncRef } from '@dxtmisha/functional'

// Инициализация (и SSR-предзагрузка) запускается немедленно
const { list, loading } = useApiManagementAsyncRef(
  { 
    path: 'api/products',
    skeleton: () => Array(3).fill({ id: 0, title: 'Loading...' })
  }
)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};