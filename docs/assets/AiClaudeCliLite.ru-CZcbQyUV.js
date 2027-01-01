import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/AiClaudeCliLite - Легковесный класс Claude CLI`}),`
`,c.jsx(n.h1,{id:`класс-aiclaudeclilite`,children:`Класс AiClaudeCliLite`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`AiClaudeCliLite`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiClaudeCliLite`}),` представляет собой легковесную реализацию `,c.jsx(n.code,{children:`AiAbstract`}),`, взаимодействующую с официальным инструментом Claude CLI путем прямого запуска без системной оболочки (shell). Он управляет временными файлами промптов с помощью `,c.jsx(n.code,{children:`ApiTmp`}),`, чтобы обойти ограничения на длину аргументов терминала.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Прямое выполнение CLI`}),` — использует `,c.jsx(n.code,{children:`execFile`}),` (`,c.jsx(n.code,{children:`node:child_process`}),`) для прямого вызова CLI-команд `,c.jsx(n.code,{children:`claude`}),` без системной оболочки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Маршрутизация через временные файлы`}),` — использует `,c.jsx(n.code,{children:`ApiTmp`}),` для сохранения длинных промптов/содержимого в локальные файлы `,c.jsx(n.code,{children:`.txt`}),`, размечая ссылки на них с помощью аннотации `,c.jsx(n.code,{children:`@`}),` для стабильной обработки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасность промптов`}),` — передает промпт массивом аргументов без shell-интерполяции, исключая риски инъекций команд, и принудительно навязывает строгий формат вывода ответов (например, `,c.jsx(n.code,{children:`Output strictly the code/answer. No preamble, no chatter, no reasoning`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Очистка ресурсов`}),` — автоматически удаляет все временные папки и файлы при получении ответа или возникновении ошибки.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`AiClaudeCliLite`}),` требует ручной передачи учетных данных через конструктор.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — API-ключ для сервиса Anthropic.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — начальный идентификатор модели.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const ai = new AiClaudeCliLite(process.env.ANTHROPIC_API_KEY, 'claude-3-5-sonnet-20241022')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`внутренние-хуки-реализации`,children:`Внутренние хуки реализации`}),`
`,c.jsxs(n.p,{children:[`Эти защищенные методы реализуют обязательный интерфейс расширения `,c.jsx(n.code,{children:`AiAbstract`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Устанавливает `,c.jsx(n.code,{children:`this.ai`}),` в пустой объект.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toImages(): any`}),` — Возвращает пустой массив `,c.jsx(n.code,{children:`[]`}),` (изображения игнорируются при выполнении через CLI).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toContents(): any`}),` — Преобразует накопленные `,c.jsx(n.code,{children:`contents`}),` во временные файлы с помощью `,c.jsx(n.code,{children:`ApiTmp.createFile`}),` и возвращает их отформатированные пути.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Объединяет все временные файлы, формирует список аргументов, запускает CLI напрямую без оболочки и очищает ресурсы.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};