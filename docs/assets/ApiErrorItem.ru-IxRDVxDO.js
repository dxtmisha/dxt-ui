import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ApiErrorItem - Экземпляр ошибки`}),`
`,c.jsx(t.h1,{id:`класс-apierroritem`,children:`Класс ApiErrorItem`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`ApiErrorItem`}),` является `,c.jsx(t.strong,{children:`оберткой данных для ответов об ошибках API`}),`. Он инкапсулирует контекст запроса (метод, ответ) и идентифицированные критерии ошибки из хранилища, предоставляя единый интерфейс для извлечения деталей ошибки.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инкапсуляция данных`}),` — хранит полный контекст сбоя API, включая сырой объект `,c.jsx(t.code,{children:`Response`}),` от Fetch.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единое извлечение`}),` — обеспечивает последовательный доступ к кодам и сообщениям об ошибках, независимо от того, были ли они получены из тела ответа или из предварительно определенных критериев хранилища.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамические сообщения`}),` — разрешает сообщения об ошибках, используя статические строки или динамические функции-фабрики на основе ответа.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`аксессоры`,children:`Аксессоры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMethod(): ApiMethodItem`}),` — Возвращает HTTP-метод, использованный для запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getResponse(): Response`}),` — Возвращает сырой объект ответа Fetch.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getError(): ApiErrorStorageItem | undefined`}),` — Возвращает идентифицированные критерии ошибки из хранилища.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatus(): number`}),` — Возвращает код статуса HTTP.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`извлечение-данных`,children:`Извлечение данных`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCode(): string | number | undefined`}),` — Получает код ошибки из критериев хранилища.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMessage(): string | undefined`}),` — Разрешает сообщение об ошибке (проверяет критерии хранилища или использует значения по умолчанию из ответа).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура`,children:`Архитектура`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiErrorItem`}),` обычно создается фабрикой `,c.jsx(t.code,{children:`ApiError.getItem()`}),`. Он служит конечным продуктом фазы анализа ошибок, готовым к использованию компонентами UI или сервисами логирования.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};