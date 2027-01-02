import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/LibraryAiMcp - Генератор TypeScript-файла ресурсов MCP`}),`
`,c.jsx(t.h1,{id:`класс-libraryaimcp`,children:`Класс LibraryAiMcp`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`LibraryAiMcp`}),` отвечает за генерацию TypeScript-файла (`,c.jsx(t.code,{children:`ai-mcp-all-resources.ts`}),`) со структурированными ресурсами MCP на основе объединенного манифеста `,c.jsx(t.code,{children:`ai-mcp-all-resources.json`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая генерация TypeScript-модуля`}),` — преобразует JSON-ресурсы в строго типизированный TypeScript-файл с динамическими импортами.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Группировка по пакетам`}),` — группирует ресурсы по именам npm-пакетов и создает переменные вида `,c.jsx(t.code,{children:`mcp<PackageName>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка динамических обработчиков`}),` — регистрирует асинхронные обработчики `,c.jsx(t.code,{children:`read: () => import(...)`}),` для текстовых и графических ресурсов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с ai-prompt.md`}),` — автоматически включает корневой файл `,c.jsx(t.code,{children:`ai-prompt.md`}),` в список глобальных ресурсов MCP при его наличии.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`source: PropertiesFilePath | Record<string, unknown>[]`}),` — `,c.jsxs(t.em,{children:[`(опционально, по умолчанию `,c.jsx(t.code,{children:`UI_FILE_AI_MCP_ALL`}),`)`]}),` путь к JSON-файлу ресурсов или массив записей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fileTs: PropertiesFilePath`}),` — `,c.jsxs(t.em,{children:[`(опционально, по умолчанию `,c.jsx(t.code,{children:`UI_FILE_AI_MCP_ALL_TS`}),`)`]}),` путь к целевому TypeScript-файлу.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiMcp } from '@dxtmisha/scripts'

const mcp = new LibraryAiMcp()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`getresources-recordstring-unknown`,children:c.jsx(t.code,{children:`getResources(): Record<string, unknown>[]`})}),`
`,c.jsx(t.p,{children:`Возвращает массив распарсенных ресурсов MCP.`}),`
`,c.jsx(t.h3,{id:`isprompt-boolean`,children:c.jsx(t.code,{children:`isPrompt(): boolean`})}),`
`,c.jsxs(t.p,{children:[`Проверяет существование файла `,c.jsx(t.code,{children:`ai-prompt.md`}),` в корне проекта.`]}),`
`,c.jsx(t.h3,{id:`make-void`,children:c.jsx(t.code,{children:`make(): void`})}),`
`,c.jsxs(t.p,{children:[`Читает `,c.jsx(t.code,{children:`ai-mcp-all-resources.json`}),` и генерирует `,c.jsx(t.code,{children:`ai-mcp-all-resources.ts`}),`.`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiMcp } from '@dxtmisha/scripts'

const mcp = new LibraryAiMcp()
mcp.make()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};