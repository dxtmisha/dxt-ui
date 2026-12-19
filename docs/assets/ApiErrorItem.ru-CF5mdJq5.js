import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/ApiErrorItem - Экземпляр ошибки`}),`
`,c.jsx(n.h1,{id:`класс-apierroritem`,children:`Класс ApiErrorItem`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`ApiErrorItem`}),` является `,c.jsx(n.strong,{children:`оберткой данных для ответов об ошибках API`}),`. Он инкапсулирует контекст запроса (метод, ответ) и идентифицированные критерии ошибки из хранилища, предоставляя единый интерфейс для извлечения деталей ошибки.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инкапсуляция данных`}),` — хранит полный контекст сбоя API, включая сырой объект `,c.jsx(n.code,{children:`Response`}),` от Fetch.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единое извлечение`}),` — обеспечивает последовательный доступ к кодам и сообщениям об ошибках, независимо от того, были ли они получены из тела ответа или из предварительно определенных критериев хранилища.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамические сообщения`}),` — разрешает сообщения об ошибках, используя статические строки или динамические функции-фабрики на основе ответа.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`аксессоры`,children:`Аксессоры`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMethod(): ApiMethodItem`}),` — Возвращает HTTP-метод, использованный для запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getResponse(): Response`}),` — Возвращает сырой объект ответа Fetch.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getError(): ApiErrorStorageItem | undefined`}),` — Возвращает идентифицированные критерии ошибки из хранилища.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatus(): number`}),` — Возвращает код статуса HTTP.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`извлечение-данных`,children:`Извлечение данных`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCode(): string | number | undefined`}),` — Получает код ошибки из критериев хранилища.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMessage(): string | undefined`}),` — Разрешает сообщение об ошибке (проверяет критерии хранилища или использует значения по умолчанию из ответа).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура`,children:`Архитектура`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiErrorItem`}),` обычно создается фабрикой `,c.jsx(n.code,{children:`ApiError.getItem()`}),`. Он служит конечным продуктом фазы анализа ошибок, готовым к использованию компонентами UI или сервисами логирования.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};