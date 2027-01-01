import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/AiClaudeAgentLite - Легковесный класс Claude Agent SDK`}),`
`,c.jsx(n.h1,{id:`класс-aiclaudeagentlite`,children:`Класс AiClaudeAgentLite`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`AiClaudeAgentLite`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiClaudeAgentLite`}),` представляет собой легковесную реализацию `,c.jsx(n.code,{children:`AiAbstract`}),`, использующую пакет `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` для взаимодействия с Claude в `,c.jsx(n.strong,{children:`Режиме агента`}),`. В этом режиме Claude может выполнять задачи, используя интерактивный цикл вызова инструментов, управлять локальным окружением и совершать сложные изменения файлов.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Циклы агента`}),` — использует интерактивный цикл генератора `,c.jsx(n.code,{children:`query`}),` из Agent SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое принятие правок`}),` — настроен по умолчанию с `,c.jsx(n.code,{children:`permissionMode: 'acceptEdits'`}),` и `,c.jsx(n.code,{children:`allowDangerouslySkipPermissions: true`}),` для включения прямого автоматизированного редактирования локальных файлов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отказоустойчивость`}),` — оборачивает циклы выполнения в блоки try-catch и логирует ошибки в `,c.jsx(n.code,{children:`console.error`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`AiClaudeAgentLite`}),` требует ручной передачи учетных данных через конструктор.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — API-ключ для сервиса Anthropic.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — начальный идентификатор модели.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const agent = new AiClaudeAgentLite(process.env.ANTHROPIC_API_KEY, 'claude-3-5-sonnet-20241022')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`внутренние-хуки-реализации`,children:`Внутренние хуки реализации`}),`
`,c.jsxs(n.p,{children:[`Эти защищенные методы реализуют обязательный интерфейс расширения `,c.jsx(n.code,{children:`AiAbstract`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Устанавливает `,c.jsx(n.code,{children:`this.ai`}),` в пустой объект для удовлетворения базового контракта инициализации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toImages(): any`}),` — Возвращает пустой массив `,c.jsx(n.code,{children:`[]`}),` (обработка изображений в настоящее время игнорируется или делегируется в режиме агента).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toContents(): any`}),` — Форматирует и объединяет накопленные текстовые инструкции `,c.jsx(n.code,{children:`contents`}),` с помощью двойного переноса строки `,c.jsx(n.code,{children:`\\n\\n`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Организует генератор `,c.jsx(n.code,{children:`query`}),` из Agent SDK, прослушивая потоковые сообщения, извлекая успешный `,c.jsx(n.code,{children:`result`}),` и возвращая его в виде строки.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};