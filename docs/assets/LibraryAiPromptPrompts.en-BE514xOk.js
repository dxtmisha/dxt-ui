import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/LibraryAiPromptPrompts - Prompt section from the ai-prompts folder`}),`
`,c.jsx(t.h1,{id:`libraryaipromptprompts-class`,children:`LibraryAiPromptPrompts Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`LibraryAiPromptPrompts`}),` class reads the markdown files of the `,c.jsx(t.strong,{children:`ai-prompts directory`}),`, takes `,c.jsx(t.code,{children:`name`}),` and `,c.jsx(t.code,{children:`description`}),` from their YAML frontmatter and builds the skills section of the prompt.`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new LibraryAiPromptPrompts(dir?)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — directory with prompt files.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): string | undefined`}),` — returns the markdown section, or `,c.jsx(t.code,{children:`undefined`}),` when there are no files with valid frontmatter.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiPromptPrompts } from '@dxtmisha/scripts'

const section = new LibraryAiPromptPrompts().make()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};