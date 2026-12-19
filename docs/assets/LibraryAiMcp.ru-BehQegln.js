import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/LibraryAiMcp - Генератор TypeScript-файла ресурсов MCP`}),`
`,c.jsx(n.h1,{id:`класс-libraryaimcp`,children:`Класс LibraryAiMcp`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`LibraryAiMcp`}),` отвечает за генерацию TypeScript-файла (`,c.jsx(n.code,{children:`ai-mcp-all-resources.ts`}),`) со структурированными ресурсами MCP на основе объединенного манифеста `,c.jsx(n.code,{children:`ai-mcp-all-resources.json`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая генерация TypeScript-модуля`}),` — преобразует JSON-ресурсы в строго типизированный TypeScript-файл с динамическими импортами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Группировка по пакетам`}),` — группирует ресурсы по именам npm-пакетов и создает переменные вида `,c.jsx(n.code,{children:`mcp<PackageName>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка динамических обработчиков`}),` — регистрирует асинхронные обработчики `,c.jsx(n.code,{children:`read: () => import(...)`}),` для текстовых и графических ресурсов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с ai-prompt.md`}),` — автоматически включает корневой файл `,c.jsx(n.code,{children:`ai-prompt.md`}),` в список глобальных ресурсов MCP при его наличии.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`source: PropertiesFilePath | Record<string, unknown>[]`}),` — `,c.jsxs(n.em,{children:[`(опционально, по умолчанию `,c.jsx(n.code,{children:`UI_FILE_AI_MCP_ALL`}),`)`]}),` путь к JSON-файлу ресурсов или массив записей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fileTs: PropertiesFilePath`}),` — `,c.jsxs(n.em,{children:[`(опционально, по умолчанию `,c.jsx(n.code,{children:`UI_FILE_AI_MCP_ALL_TS`}),`)`]}),` путь к целевому TypeScript-файлу.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiMcp } from '@dxtmisha/scripts'

const mcp = new LibraryAiMcp()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`getresources-recordstring-unknown`,children:c.jsx(n.code,{children:`getResources(): Record<string, unknown>[]`})}),`
`,c.jsx(n.p,{children:`Возвращает массив распарсенных ресурсов MCP.`}),`
`,c.jsx(n.h3,{id:`isprompt-boolean`,children:c.jsx(n.code,{children:`isPrompt(): boolean`})}),`
`,c.jsxs(n.p,{children:[`Проверяет существование файла `,c.jsx(n.code,{children:`ai-prompt.md`}),` в корне проекта.`]}),`
`,c.jsx(n.h3,{id:`make-void`,children:c.jsx(n.code,{children:`make(): void`})}),`
`,c.jsxs(n.p,{children:[`Читает `,c.jsx(n.code,{children:`ai-mcp-all-resources.json`}),` и генерирует `,c.jsx(n.code,{children:`ai-mcp-all-resources.ts`}),`.`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiMcp } from '@dxtmisha/scripts'

const mcp = new LibraryAiMcp()
mcp.make()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};