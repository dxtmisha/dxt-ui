import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/LibraryAiPromptAgents - Синхронизация ai-prompt в AGENTS.md`}),`
`,c.jsx(n.h1,{id:`класс-libraryaipromptagents`,children:`Класс LibraryAiPromptAgents`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`LibraryAiPromptAgents`}),` поддерживает актуальность `,c.jsxs(n.strong,{children:[`раздела ai-prompt в `,c.jsx(n.code,{children:`AGENTS.md`})]}),`. Раздел обёрнут в комментарии-маркеры с MD5-хэшем, поэтому остальной файл сохраняется, а неизменённое содержимое не перезаписывается.`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new LibraryAiPromptAgents(targetFile?)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetFile: string`}),` — обновляемый файл, по умолчанию `,c.jsx(n.code,{children:`AGENTS.md`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — создаёт файл, обновляет отмеченный раздел или дописывает его — только если содержимое изменилось.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiPromptAgents } from '@dxtmisha/scripts'

new LibraryAiPromptAgents().make()
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};