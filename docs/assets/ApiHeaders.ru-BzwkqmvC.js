import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ApiHeaders - Заголовки API-запросов`}),`
`,c.jsx(t.h1,{id:`класс-apiheaders`,children:`Класс ApiHeaders`}),`
`,c.jsxs(t.p,{children:[`Класс для управления и слияния заголовков HTTP-запросов. Он обрабатывает заголовки по умолчанию для всего приложения, пользовательские заголовки для конкретных запросов и автоматическое назначение `,c.jsx(t.code,{children:`Content-Type`}),`.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiHeaders`}),` является `,c.jsx(t.strong,{children:`вспомогательным классом`}),`, предназначенным для управления HTTP-заголовками. В большинстве случаев рекомендуется определять глобальные заголовки через параметр `,c.jsx(t.code,{children:`headers`}),` в глобальной конфигурации `,c.jsx(t.code,{children:`Api`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Заголовки по умолчанию`}),` — Установите глобальные заголовки, такие как `,c.jsx(t.code,{children:`Authorization`}),` или `,c.jsx(t.code,{children:`X-App-Version`}),`, один раз.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамический Content-Type`}),` — Автоматически управляет заголовком `,c.jsx(t.code,{children:`Content-Type`}),` (по умолчанию `,c.jsx(t.code,{children:`application/json;charset=UTF-8`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасное слияние`}),` — Объединяет несколько источников заголовков без изменения исходных объектов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Валидация`}),` — Гарантирует, что для заголовков используются только допустимые объекты.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsxs(t.p,{children:[`Объединяет заголовки по умолчанию с пользовательскими и добавляет `,c.jsx(t.code,{children:`Content-Type`}),`. Если параметр `,c.jsx(t.code,{children:`value`}),` равен `,c.jsx(t.code,{children:`null`}),`, заголовки отключаются.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: Record<string, string> | null`}),` — Пользовательские заголовки для слияния.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string | undefined | null`}),` — Значение `,c.jsx(t.code,{children:`Content-Type`}),` (по умолчанию `,c.jsx(t.code,{children:`application/json;charset=UTF-8`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Record<string, string> | undefined`}),` — Объект объединенных заголовков.`]}),`
`,c.jsx(t.h4,{id:`getbyrequest`,children:c.jsx(t.code,{children:`getByRequest`})}),`
`,c.jsxs(t.p,{children:[`Специализированная версия метода `,c.jsx(t.code,{children:`get`}),`, которая корректирует заголовки в зависимости от типа запроса. Для `,c.jsx(t.code,{children:`FormData`}),` она удаляет `,c.jsx(t.code,{children:`Content-Type`}),` из объединённых глобальных заголовков и заголовков запроса, чтобы `,c.jsx(t.code,{children:`fetch`}),` сформировал `,c.jsx(t.code,{children:`boundary`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request?: ApiFetch['request']`}),` — Данные запроса (Объект, FormData или Строка).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: Record<string, string> | null`}),` — Пользовательские заголовки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string | null`}),` — Желаемый `,c.jsx(t.code,{children:`Content-Type`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Record<string, string> | undefined`}),` — Обработанный объект заголовков.`]}),`
`,c.jsx(t.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(headers: ApiHeadersValue): this`}),` — Устанавливает или обновляет заголовки по умолчанию.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h4,{id:`apiheadersvalue`,children:c.jsx(t.code,{children:`ApiHeadersValue`})}),`
`,c.jsx(t.p,{children:`Обычный объект, представляющий HTTP-заголовки.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[key: string]: string`}),` — Пары ключ-значение, где ключ — имя заголовка, а значение — содержимое заголовка.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};