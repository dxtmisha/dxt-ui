import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/AiClaudeCliLite - Легковесный класс Claude CLI`}),`
`,c.jsx(t.h1,{id:`класс-aiclaudeclilite`,children:`Класс AiClaudeCliLite`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`AiClaudeCliLite`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiClaudeCliLite`}),` представляет собой легковесную реализацию `,c.jsx(t.code,{children:`AiAbstract`}),`, взаимодействующую с официальным инструментом Claude CLI путем прямого запуска без системной оболочки (shell). Он управляет временными файлами промптов с помощью `,c.jsx(t.code,{children:`ApiTmp`}),`, чтобы обойти ограничения на длину аргументов терминала.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Прямое выполнение CLI`}),` — использует `,c.jsx(t.code,{children:`execFile`}),` (`,c.jsx(t.code,{children:`node:child_process`}),`) для прямого вызова CLI-команд `,c.jsx(t.code,{children:`claude`}),` без системной оболочки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Маршрутизация через временные файлы`}),` — использует `,c.jsx(t.code,{children:`ApiTmp`}),` для сохранения длинных промптов/содержимого в локальные файлы `,c.jsx(t.code,{children:`.txt`}),`, размечая ссылки на них с помощью аннотации `,c.jsx(t.code,{children:`@`}),` для стабильной обработки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасность промптов`}),` — передает промпт массивом аргументов без shell-интерполяции, исключая риски инъекций команд, и принудительно навязывает строгий формат вывода ответов (например, `,c.jsx(t.code,{children:`Output strictly the code/answer. No preamble, no chatter, no reasoning`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Очистка ресурсов`}),` — автоматически удаляет все временные папки и файлы при получении ответа или возникновении ошибки.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`AiClaudeCliLite`}),` требует ручной передачи учетных данных через конструктор.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — API-ключ для сервиса Anthropic.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — начальный идентификатор модели.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiClaudeCliLite(process.env.ANTHROPIC_API_KEY, 'claude-3-5-sonnet-20241022')
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`внутренние-хуки-реализации`,children:`Внутренние хуки реализации`}),`
`,c.jsxs(t.p,{children:[`Эти защищенные методы реализуют обязательный интерфейс расширения `,c.jsx(t.code,{children:`AiAbstract`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Устанавливает `,c.jsx(t.code,{children:`this.ai`}),` в пустой объект.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toImages(): any`}),` — Возвращает пустой массив `,c.jsx(t.code,{children:`[]`}),` (изображения игнорируются при выполнении через CLI).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toContents(): any`}),` — Преобразует накопленные `,c.jsx(t.code,{children:`contents`}),` во временные файлы с помощью `,c.jsx(t.code,{children:`ApiTmp.createFile`}),` и возвращает их отформатированные пути.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Объединяет все временные файлы, формирует список аргументов, запускает CLI напрямую без оболочки и очищает ресурсы.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};