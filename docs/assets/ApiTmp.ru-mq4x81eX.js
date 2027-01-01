import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/ApiTmp - Утилита временных файлов промптов AI`}),`
`,c.jsx(n.h1,{id:`класс-apitmp`,children:`Класс ApiTmp`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`ApiTmp`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`ApiTmp`}),` представляет собой вспомогательную утилиту, предназначенную для управления временными файлами промптов на файловой системе в директории `,c.jsx(n.code,{children:`./ai-tmp`}),`. Он в основном используется ИИ-сервисами на базе CLI для записи больших объемов текста во временные файлы во избежание превышения лимитов длины аргументов терминала.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасная буферизация на диске`}),` — записывает большие блоки промптов на локальный диск во время генерации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Уникальные идентификаторы`}),` — увеличивает глобальный счетчик идентификаторов файлов, общий для всех экземпляров, для предотвращения конфликтов параллельной записи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Очистка данных`}),` — удаляет только временные файлы, созданные экземпляром, не затрагивая файлы параллельно работающих экземпляров.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`ApiTmp`}),` может быть инициализирован напрямую.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const tmp = new ApiTmp()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление-файлами`,children:`Управление файлами`}),`
`,c.jsx(n.h4,{id:`createfile`,children:c.jsx(n.code,{children:`createFile`})}),`
`,c.jsx(n.p,{children:`Записывает содержимое промпта в уникально пронумерованный временный файл и возвращает отформатированную инструкцию со ссылкой для командной строки.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`content: string`}),` — Текстовое содержимое промпта для записи на диск.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — Отформатированная строка ссылки на путь (например, `,c.jsx(n.code,{children:`Please read the following file as it contains the prompt instructions: @./ai-tmp/Prompt-1.txt`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const promptReference = tmp.createFile('Привет, Claude, пожалуйста, сгенерируй стандартные миксины SCSS.')
`})}),`
`,c.jsx(n.h4,{id:`removefile`,children:c.jsx(n.code,{children:`removeFile`})}),`
`,c.jsxs(n.p,{children:[`Удаляет только временные файлы, созданные этим экземпляром, из директории `,c.jsx(n.code,{children:`./ai-tmp`}),`, что делает очистку безопасной при параллельном выполнении.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`tmp.removeFile()
`})}),`
`,c.jsx(n.h3,{id:`защищенные-вспомогательные-методы`,children:`Защищенные вспомогательные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFileName(): string`}),` — Генерирует уникальный инкрементируемый путь к файлу (например, `,c.jsx(n.code,{children:`./ai-tmp/Prompt-1.txt`}),`).`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};