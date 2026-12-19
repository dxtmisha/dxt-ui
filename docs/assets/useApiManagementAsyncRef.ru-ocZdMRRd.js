import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Composables/useApiManagementAsyncRef - Асинхронная инициализация управления API`}),`
`,c.jsx(n.h1,{id:`useapimanagementasyncref`,children:c.jsx(n.code,{children:`useApiManagementAsyncRef`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`useApiManagementAsyncRef`}),` — это асинхронная обертка над `,c.jsx(n.a,{href:`./useApiManagementRef.ru.mdx`,children:c.jsx(n.code,{children:`useApiManagementRef`})}),`, которая выполняет немедленную инициализацию запроса.`]}),`
`,c.jsxs(n.p,{children:[`В отличие от стандартного `,c.jsx(n.code,{children:`useApiManagementRef`}),`, который инициализируется "лениво" (при первом обращении к списку или данным), этот метод вызывает `,c.jsx(n.code,{children:`initSsr()`}),` сразу при создании. Это делает его идеальным выбором для использования в SSR-окружении.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Немедленная инициализация`}),` — запускает процесс инициализации GET-запроса сразу при вызове хука.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка SSR`}),` — гарантирует, что данные будут загружены на сервере до рендеринга страницы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Полная функциональность Management`}),` — сохраняет все возможности `,c.jsx(n.code,{children:`useApiManagementRef`}),`, включая форматировщики, поиск и мутации.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`параметры`,children:`Параметры`}),`
`,c.jsxs(n.p,{children:[`Параметры полностью идентичны `,c.jsx(n.a,{href:`./useApiManagementRef.ru.mdx`,children:c.jsx(n.code,{children:`useApiManagementRef`})}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`propsGet: ApiManagementGet<Return, Type>`}),` — настройки главного GET-запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`formattersOptions?: FormattersOptions`}),` — правила форматирования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`searchOptions?: ApiManagementSearch<Item, Columns>`}),` — настройки поиска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`postRequest / putRequest / deleteRequest`}),` — настройки мутаций.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`action?: () => Promise<void> | void`}),` — Общий колбэк после получения любого ответа на мутацию, независимо от успешности.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actionSuccess?: () => Promise<void> | void`}),` — Общий колбэк после получения успешного ответа на мутацию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actionError?: () => Promise<void> | void`}),` — Общий колбэк после получения ошибочного ответа на мутацию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiInstance?: ApiInstance`}),` — экземпляр API.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Колбэки `,c.jsx(n.code,{children:`action`}),`, `,c.jsx(n.code,{children:`actionSuccess`}),` и `,c.jsx(n.code,{children:`actionError`}),` настраиваются отдельно в `,c.jsx(n.code,{children:`postRequest`}),`, `,c.jsx(n.code,{children:`putRequest`}),` и `,c.jsx(n.code,{children:`deleteRequest`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Методы `,c.jsx(n.code,{children:`sendPost`}),`, `,c.jsx(n.code,{children:`sendPut`}),` и `,c.jsx(n.code,{children:`sendDelete`}),` ожидают сначала `,c.jsx(n.code,{children:`action`}),` конкретной мутации, затем общий `,c.jsx(n.code,{children:`action`}),`. Пока колбэки выполняются, loading мутации остаётся активным. После общего колбэка успешный ответ запускает фоновое обновление GET; завершения этого GET методы `,c.jsx(n.code,{children:`send`}),` не ожидают. Если общий колбэк выбрасывает ошибку или возвращает отклонённый Promise, `,c.jsx(n.code,{children:`send`}),` возвращает `,c.jsx(n.code,{children:`undefined`}),` и завершает свой вызов. Loading остаётся активным, пока выполняются другие параллельные вызовы.`]}),`
`,c.jsx(n.h2,{id:`возвращаемое-значение`,children:`Возвращаемое значение`}),`
`,c.jsxs(n.p,{children:[`Возвращает объект управления API. Состав возвращаемого значения полностью идентичен `,c.jsx(n.a,{href:`./useApiManagementRef.ru.mdx`,children:c.jsx(n.code,{children:`useApiManagementRef`})}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isValid: ComputedRef<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),`, если данные прошли проверку `,c.jsx(n.code,{children:`typeData`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isResponseContractValid: ComputedRef<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),`, если данные ответа соответствуют определенному контракту.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`responseValidationResult: ComputedRef<ApiDataValidation | undefined>`}),` — подробный результат валидации контракта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: ComputedRef`}),` — обработанный массив данных с поддержкой Skeleton, форматтеров и поиска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: ComputedRef<ApiData<Return> | undefined>`}),` — «сырые» реактивные данные из `,c.jsx(n.code,{children:`useApiRef`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorItem: ComputedRef<ApiErrorItem | undefined>`}),` — текущий объект ошибки, если запрос не удался.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`length: ComputedRef<number>`}),` — текущее количество элементов в `,c.jsx(n.code,{children:`list`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`starting / loading / reading`}),` — флаги состояния запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loadingSearch / loadingPost / loadingPut / loadingDelete`}),` — состояния загрузки для поиска и мутаций.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSearch / search`}),` — статус поиска и реактивная строка поиска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sendPost / sendPut / sendDelete`}),` — методы для выполнения мутаций.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset / abort`}),` — методы управления.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useApiManagementAsyncRef } from '@dxtmisha/functional'

// Инициализация (и SSR-предзагрузка) запускается немедленно
const { list, loading } = useApiManagementAsyncRef(
  { 
    path: 'api/products',
    skeleton: () => Array(3).fill({ id: 0, title: 'Loading...' })
  }
)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};