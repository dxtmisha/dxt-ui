import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/AiZAiLite - Легковесный класс Z.ai (Zhipu AI)`}),`
`,c.jsx(n.h1,{id:`класс-aizailite`,children:`Класс AiZAiLite`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`AiZAiLite`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiZAiLite`}),` представляет собой легковесную реализацию `,c.jsx(n.code,{children:`AiOpenAiLite`}),`, сконфигурированную для Zhipu AI (Z.ai). Он переопределяет метод инициализации клиента для перенаправления всех запросов на OpenAI-совместимый эндпоинт Z.ai.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Совместимость с OpenAI`}),` — наследует все возможности `,c.jsx(n.code,{children:`AiOpenAiLite`}),`, включая генерацию текста, буферы промптов и мультимодальные структуры.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Выделенный эндпоинт`}),` — автоматически настраивает клиент OpenAI с базовым URL-адресом Z.ai (`,c.jsx(n.code,{children:`https://api.z.ai/api/paas/v4`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`AiZAiLite`}),` требует ручной передачи учетных данных через конструктор.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — API-ключ для сервиса Z.ai.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — начальный идентификатор модели (например, 'glm-4').`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const ai = new AiZAiLite(process.env.ZAI_API_KEY, 'glm-4')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`внутренние-хуки-реализации`,children:`Внутренние хуки реализации`}),`
`,c.jsxs(n.p,{children:[`Этот класс переопределяет хук инициализации `,c.jsx(n.code,{children:`AiOpenAiLite`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Создает экземпляр клиента `,c.jsx(n.code,{children:`OpenAI`}),` с базовым URL-адресом Z.ai и предоставленным ключом.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};