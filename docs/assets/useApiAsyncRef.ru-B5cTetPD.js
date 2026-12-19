import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Composables/useApiAsyncRef - Асинхронная инициализация`}),`
`,c.jsx(n.h1,{id:`useapiasyncref`,children:c.jsx(n.code,{children:`useApiAsyncRef`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`useApiAsyncRef`}),` — это асинхронная обертка над `,c.jsx(n.a,{href:`./useApiRef.ru.mdx`,children:c.jsx(n.code,{children:`useApiRef`})}),`, которая выполняет немедленную инициализацию запроса.`]}),`
`,c.jsxs(n.p,{children:[`В отличие от стандартного `,c.jsx(n.code,{children:`useApiRef`}),`, который инициализируется "лениво" (при первом обращении к данным), этот метод вызывает `,c.jsx(n.code,{children:`initSsr()`}),` сразу.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Немедленная инициализация`}),` — запускает запрос сразу при вызове хука.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка SSR`}),` — гарантирует наличие данных перед рендерингом страницы на сервере.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`параметры`,children:`Параметры`}),`
`,c.jsxs(n.p,{children:[`Параметры полностью идентичны `,c.jsx(n.code,{children:`useApiRef`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: RefOrNormal<string | undefined>`}),` — путь к endpoint.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ApiOptions`}),` — опции запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reactivity?: boolean`}),` — включить ли реактивность.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`conditions?: RefType<boolean>`}),` — условия выполнения запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformation?: (data: T, isResponseContractValid?: ApiDataValidation) => ApiData<R>`}),` — преобразование данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validateResponseContract?: (data: T) => ApiDataValidation`}),` — валидация контракта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorContract?: ApiErrorStorageList`}),` — хранилище контрактов ошибок ответа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unmounted?: boolean`}),` — удаление из кэша при размонтировании.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiInstance?: ApiInstance`}),` — экземпляр API.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`возвращаемое-значение`,children:`Возвращаемое значение`}),`
`,c.jsxs(n.p,{children:[`Возвращает объект `,c.jsx(n.code,{children:`UseApiRef<R>`}),`:`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Реактивные состояния:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: ComputedRef<ApiData<R> | undefined>`}),` — реактивные данные.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: Ref<ApiData<R> | undefined>`}),` — реактивный элемент.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorItem: ComputedRef<ApiErrorItem | undefined>`}),` — текущий объект ошибки, если запрос не удался.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isResponseContractValid: ComputedRef<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),`, если контракт ответа валиден.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`responseValidationResult: ComputedRef<ApiDataValidation | undefined>`}),` — подробный результат валидации контракта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`length: ComputedRef<number>`}),` — количество элементов в списке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`starting: ComputedRef<boolean>`}),` — флаг начальной фазы загрузки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loading: Ref<boolean>`}),` — текущий статус загрузки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reading: Ref<boolean>`}),` — флаг активной обработки данных.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Методы:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isStarting(): boolean`}),`, `,c.jsx(n.code,{children:`isLoading(): boolean`}),`, `,c.jsx(n.code,{children:`isReading(): boolean`}),` — методы проверки статуса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): ApiData<R> | undefined`}),` — получить текущее значение данных без реактивности.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — ручная инициализация.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initSsr(): void`}),` — инициализация для SSR.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): Promise<void>`}),` — принудительный перезапуск запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stop(): void`}),` — остановка наблюдения и очистка данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abort(): void`}),` — отмена текущего HTTP-запроса.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useApiAsyncRef } from '@dxtmisha/functional'

// Инициализация запускается немедленно
const { data, loading } = useApiAsyncRef(
  'users/list',
  { method: 'GET' }
)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};