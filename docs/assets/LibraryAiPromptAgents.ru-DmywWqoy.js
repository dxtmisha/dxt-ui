import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/LibraryAiPromptAgents - Синхронизация ai-prompt в AGENTS.md`}),`
`,c.jsx(t.h1,{id:`класс-libraryaipromptagents`,children:`Класс LibraryAiPromptAgents`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`LibraryAiPromptAgents`}),` поддерживает актуальность `,c.jsxs(t.strong,{children:[`раздела ai-prompt в `,c.jsx(t.code,{children:`AGENTS.md`})]}),`. Раздел обёрнут в комментарии-маркеры с MD5-хэшем, поэтому остальной файл сохраняется, а неизменённое содержимое не перезаписывается.`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new LibraryAiPromptAgents(targetFile?)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetFile: string`}),` — обновляемый файл, по умолчанию `,c.jsx(t.code,{children:`AGENTS.md`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — создаёт файл, обновляет отмеченный раздел или дописывает его — только если содержимое изменилось.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiPromptAgents } from '@dxtmisha/scripts'

new LibraryAiPromptAgents().make()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};