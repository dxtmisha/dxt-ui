import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/ApiTmp - Утилита временных файлов промптов AI`}),`
`,c.jsx(t.h1,{id:`класс-apitmp`,children:`Класс ApiTmp`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`ApiTmp`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`ApiTmp`}),` представляет собой вспомогательную утилиту, предназначенную для управления временными файлами промптов на файловой системе в директории `,c.jsx(t.code,{children:`./ai-tmp`}),`. Он в основном используется ИИ-сервисами на базе CLI для записи больших объемов текста во временные файлы во избежание превышения лимитов длины аргументов терминала.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасная буферизация на диске`}),` — записывает большие блоки промптов на локальный диск во время генерации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Уникальные идентификаторы`}),` — увеличивает глобальный счетчик идентификаторов файлов, общий для всех экземпляров, для предотвращения конфликтов параллельной записи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Очистка данных`}),` — удаляет только временные файлы, созданные экземпляром, не затрагивая файлы параллельно работающих экземпляров.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`ApiTmp`}),` может быть инициализирован напрямую.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const tmp = new ApiTmp()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление-файлами`,children:`Управление файлами`}),`
`,c.jsx(t.h4,{id:`createfile`,children:c.jsx(t.code,{children:`createFile`})}),`
`,c.jsx(t.p,{children:`Записывает содержимое промпта в уникально пронумерованный временный файл и возвращает отформатированную инструкцию со ссылкой для командной строки.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`content: string`}),` — Текстовое содержимое промпта для записи на диск.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — Отформатированная строка ссылки на путь (например, `,c.jsx(t.code,{children:`Please read the following file as it contains the prompt instructions: @./ai-tmp/Prompt-1.txt`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const promptReference = tmp.createFile('Привет, Claude, пожалуйста, сгенерируй стандартные миксины SCSS.')
`})}),`
`,c.jsx(t.h4,{id:`removefile`,children:c.jsx(t.code,{children:`removeFile`})}),`
`,c.jsxs(t.p,{children:[`Удаляет только временные файлы, созданные этим экземпляром, из директории `,c.jsx(t.code,{children:`./ai-tmp`}),`, что делает очистку безопасной при параллельном выполнении.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`tmp.removeFile()
`})}),`
`,c.jsx(t.h3,{id:`защищенные-вспомогательные-методы`,children:`Защищенные вспомогательные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFileName(): string`}),` — Генерирует уникальный инкрементируемый путь к файлу (например, `,c.jsx(t.code,{children:`./ai-tmp/Prompt-1.txt`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};