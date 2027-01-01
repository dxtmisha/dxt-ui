import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/AiZAiLite - Легковесный класс Z.ai (Zhipu AI)`}),`
`,c.jsx(t.h1,{id:`класс-aizailite`,children:`Класс AiZAiLite`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`AiZAiLite`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiZAiLite`}),` представляет собой легковесную реализацию `,c.jsx(t.code,{children:`AiOpenAiLite`}),`, сконфигурированную для Zhipu AI (Z.ai). Он переопределяет метод инициализации клиента для перенаправления всех запросов на OpenAI-совместимый эндпоинт Z.ai.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Совместимость с OpenAI`}),` — наследует все возможности `,c.jsx(t.code,{children:`AiOpenAiLite`}),`, включая генерацию текста, буферы промптов и мультимодальные структуры.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Выделенный эндпоинт`}),` — автоматически настраивает клиент OpenAI с базовым URL-адресом Z.ai (`,c.jsx(t.code,{children:`https://api.z.ai/api/paas/v4`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`AiZAiLite`}),` требует ручной передачи учетных данных через конструктор.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — API-ключ для сервиса Z.ai.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — начальный идентификатор модели (например, 'glm-4').`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiZAiLite(process.env.ZAI_API_KEY, 'glm-4')
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`внутренние-хуки-реализации`,children:`Внутренние хуки реализации`}),`
`,c.jsxs(t.p,{children:[`Этот класс переопределяет хук инициализации `,c.jsx(t.code,{children:`AiOpenAiLite`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Создает экземпляр клиента `,c.jsx(t.code,{children:`OpenAI`}),` с базовым URL-адресом Z.ai и предоставленным ключом.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};