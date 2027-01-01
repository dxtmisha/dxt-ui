import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/AiClaudeAgent - Сервис-класс Claude Agent SDK`}),`
`,c.jsx(t.h1,{id:`класс-aiclaudeagent`,children:`Класс AiClaudeAgent`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`AiClaudeAgent`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiClaudeAgent`}),` представляет собой конкретную реализацию `,c.jsx(t.code,{children:`AiClaudeAgentLite`}),`, которая интегрируется с настройками окружения проекта. Он автоматически загружает конфигурации и API-ключи с помощью `,c.jsx(t.code,{children:`getConfigAi()`}),` для инициализации Claude в режиме агента.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая конфигурация`}),` — автоматически загружает API-ключи и модели по умолчанию с помощью `,c.jsx(t.code,{children:`getConfigAi()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Наследуемый функционал агента`}),` — поддерживает все возможности `,c.jsx(t.code,{children:`AiClaudeAgentLite`}),`, включая выполнение запросов через Agent SDK, обработку потоков текстовых сообщений и режимы авторизации для редактирования файлов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiClaudeAgent`}),` может быть инициализирован напрямую без аргументов конструктора, так как он автоматически извлекает учетные данные из окружения.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const agent = new AiClaudeAgent()

// Накопление инструкций/контента
agent.addContent('Убедитесь, что все вспомогательные файлы помещены в папку utils.')

// Запуск запроса в режиме агента
const response = await agent.generate('Рефакторить функции форматирования внутри helper.ts.')
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.p,{children:[`Этот класс не определяет дополнительных публичных методов. Он наследует все методы настройки и выполнения из `,c.jsx(t.code,{children:`AiClaudeAgentLite`}),` и `,c.jsx(t.code,{children:`AiAbstract`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};