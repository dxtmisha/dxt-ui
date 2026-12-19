import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/ApiHeaders - Заголовки API-запросов`}),`
`,c.jsx(n.h1,{id:`класс-apiheaders`,children:`Класс ApiHeaders`}),`
`,c.jsxs(n.p,{children:[`Класс для управления и слияния заголовков HTTP-запросов. Он обрабатывает заголовки по умолчанию для всего приложения, пользовательские заголовки для конкретных запросов и автоматическое назначение `,c.jsx(n.code,{children:`Content-Type`}),`.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiHeaders`}),` является `,c.jsx(n.strong,{children:`вспомогательным классом`}),`, предназначенным для управления HTTP-заголовками. В большинстве случаев рекомендуется определять глобальные заголовки через параметр `,c.jsx(n.code,{children:`headers`}),` в глобальной конфигурации `,c.jsx(n.code,{children:`Api`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Заголовки по умолчанию`}),` — Установите глобальные заголовки, такие как `,c.jsx(n.code,{children:`Authorization`}),` или `,c.jsx(n.code,{children:`X-App-Version`}),`, один раз.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамический Content-Type`}),` — Автоматически управляет заголовком `,c.jsx(n.code,{children:`Content-Type`}),` (по умолчанию `,c.jsx(n.code,{children:`application/json;charset=UTF-8`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасное слияние`}),` — Объединяет несколько источников заголовков без изменения исходных объектов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Валидация`}),` — Гарантирует, что для заголовков используются только допустимые объекты.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsxs(n.p,{children:[`Объединяет заголовки по умолчанию с пользовательскими и добавляет `,c.jsx(n.code,{children:`Content-Type`}),`. Если параметр `,c.jsx(n.code,{children:`value`}),` равен `,c.jsx(n.code,{children:`null`}),`, заголовки отключаются.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: Record<string, string> | null`}),` — Пользовательские заголовки для слияния.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string | undefined | null`}),` — Значение `,c.jsx(n.code,{children:`Content-Type`}),` (по умолчанию `,c.jsx(n.code,{children:`application/json;charset=UTF-8`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Record<string, string> | undefined`}),` — Объект объединенных заголовков.`]}),`
`,c.jsx(n.h4,{id:`getbyrequest`,children:c.jsx(n.code,{children:`getByRequest`})}),`
`,c.jsxs(n.p,{children:[`Специализированная версия метода `,c.jsx(n.code,{children:`get`}),`, которая корректирует заголовки в зависимости от типа запроса. Для `,c.jsx(n.code,{children:`FormData`}),` она удаляет `,c.jsx(n.code,{children:`Content-Type`}),` из объединённых глобальных заголовков и заголовков запроса, чтобы `,c.jsx(n.code,{children:`fetch`}),` сформировал `,c.jsx(n.code,{children:`boundary`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request?: ApiFetch['request']`}),` — Данные запроса (Объект, FormData или Строка).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: Record<string, string> | null`}),` — Пользовательские заголовки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string | null`}),` — Желаемый `,c.jsx(n.code,{children:`Content-Type`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Record<string, string> | undefined`}),` — Обработанный объект заголовков.`]}),`
`,c.jsx(n.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(headers: ApiHeadersValue): this`}),` — Устанавливает или обновляет заголовки по умолчанию.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h4,{id:`apiheadersvalue`,children:c.jsx(n.code,{children:`ApiHeadersValue`})}),`
`,c.jsx(n.p,{children:`Обычный объект, представляющий HTTP-заголовки.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[key: string]: string`}),` — Пары ключ-значение, где ключ — имя заголовка, а значение — содержимое заголовка.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};