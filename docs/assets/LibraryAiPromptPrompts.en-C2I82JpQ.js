import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/LibraryAiPromptPrompts - Prompt section from the ai-prompts folder`}),`
`,c.jsx(n.h1,{id:`libraryaipromptprompts-class`,children:`LibraryAiPromptPrompts Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`LibraryAiPromptPrompts`}),` class reads the markdown files of the `,c.jsx(n.strong,{children:`ai-prompts directory`}),`, takes `,c.jsx(n.code,{children:`name`}),` and `,c.jsx(n.code,{children:`description`}),` from their YAML frontmatter and builds the skills section of the prompt.`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new LibraryAiPromptPrompts(dir?)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string`}),` — directory with prompt files.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): string | undefined`}),` — returns the markdown section, or `,c.jsx(n.code,{children:`undefined`}),` when there are no files with valid frontmatter.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiPromptPrompts } from '@dxtmisha/scripts'

const section = new LibraryAiPromptPrompts().make()
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};