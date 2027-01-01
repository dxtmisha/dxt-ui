import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/AiClaudeAgentLite - Легковесный класс Claude Agent SDK`}),`
`,c.jsx(t.h1,{id:`класс-aiclaudeagentlite`,children:`Класс AiClaudeAgentLite`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`AiClaudeAgentLite`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiClaudeAgentLite`}),` представляет собой легковесную реализацию `,c.jsx(t.code,{children:`AiAbstract`}),`, использующую пакет `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` для взаимодействия с Claude в `,c.jsx(t.strong,{children:`Режиме агента`}),`. В этом режиме Claude может выполнять задачи, используя интерактивный цикл вызова инструментов, управлять локальным окружением и совершать сложные изменения файлов.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Циклы агента`}),` — использует интерактивный цикл генератора `,c.jsx(t.code,{children:`query`}),` из Agent SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое принятие правок`}),` — настроен по умолчанию с `,c.jsx(t.code,{children:`permissionMode: 'acceptEdits'`}),` и `,c.jsx(t.code,{children:`allowDangerouslySkipPermissions: true`}),` для включения прямого автоматизированного редактирования локальных файлов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Отказоустойчивость`}),` — оборачивает циклы выполнения в блоки try-catch и логирует ошибки в `,c.jsx(t.code,{children:`console.error`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`AiClaudeAgentLite`}),` требует ручной передачи учетных данных через конструктор.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — API-ключ для сервиса Anthropic.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — начальный идентификатор модели.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const agent = new AiClaudeAgentLite(process.env.ANTHROPIC_API_KEY, 'claude-3-5-sonnet-20241022')
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`внутренние-хуки-реализации`,children:`Внутренние хуки реализации`}),`
`,c.jsxs(t.p,{children:[`Эти защищенные методы реализуют обязательный интерфейс расширения `,c.jsx(t.code,{children:`AiAbstract`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Устанавливает `,c.jsx(t.code,{children:`this.ai`}),` в пустой объект для удовлетворения базового контракта инициализации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toImages(): any`}),` — Возвращает пустой массив `,c.jsx(t.code,{children:`[]`}),` (обработка изображений в настоящее время игнорируется или делегируется в режиме агента).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toContents(): any`}),` — Форматирует и объединяет накопленные текстовые инструкции `,c.jsx(t.code,{children:`contents`}),` с помощью двойного переноса строки `,c.jsx(t.code,{children:`\\n\\n`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Организует генератор `,c.jsx(t.code,{children:`query`}),` из Agent SDK, прослушивая потоковые сообщения, извлекая успешный `,c.jsx(t.code,{children:`result`}),` и возвращая его в виде строки.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};