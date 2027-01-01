import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/LibraryAiPromptPrompts - Раздел промптов из папки ai-prompts`}),`
`,c.jsx(t.h1,{id:`класс-libraryaipromptprompts`,children:`Класс LibraryAiPromptPrompts`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`LibraryAiPromptPrompts`}),` читает markdown-файлы `,c.jsx(t.strong,{children:`директории ai-prompts`}),`, берёт `,c.jsx(t.code,{children:`name`}),` и `,c.jsx(t.code,{children:`description`}),` из их YAML-frontmatter и формирует раздел навыков в промпте.`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new LibraryAiPromptPrompts(dir?)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — директория с файлами промптов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): string | undefined`}),` — возвращает markdown-раздел или `,c.jsx(t.code,{children:`undefined`}),`, если нет файлов с корректным frontmatter.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiPromptPrompts } from '@dxtmisha/scripts'

const section = new LibraryAiPromptPrompts().make()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};