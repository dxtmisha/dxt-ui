import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/ApiTmp - Temporary File Helper for AI prompts`}),`
`,c.jsx(n.h1,{id:`apitmp-class`,children:`ApiTmp Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ApiTmp`}),` class is a helper utility designed to manage temporary prompt files on the filesystem under the `,c.jsx(n.code,{children:`./ai-tmp`}),` directory. It is primarily used by CLI-based AI services to dump large text inputs into text files to prevent terminal argument length violations.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Disk Buffering`}),` — writes large prompt blocks to the local disk during generation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unique Identifiers`}),` — increments a global file ID counter shared across all instances to prevent concurrent write collisions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Clean PURGE Actions`}),` — removes only the temporary files created by the instance, keeping files of concurrently running instances intact.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ApiTmp`}),` class can be instantiated directly.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ApiTmp } from '@dxtmisha/scripts'

const tmp = new ApiTmp()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`files-management`,children:`Files Management`}),`
`,c.jsx(n.h4,{id:`createfile`,children:c.jsx(n.code,{children:`createFile`})}),`
`,c.jsx(n.p,{children:`Writes prompt content to a uniquely numbered temporary file and returns a formatted command-line reference instruction.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`content: string`}),` — The text content of the prompt to write to disk.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`}),` — A formatted path reference string (e.g., `,c.jsx(n.code,{children:`Please read the following file as it contains the prompt instructions: @./ai-tmp/Prompt-1.txt`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const promptReference = tmp.createFile('Hello Claude, please generate standard SCSS mixins.')
`})}),`
`,c.jsx(n.h4,{id:`removefile`,children:c.jsx(n.code,{children:`removeFile`})}),`
`,c.jsxs(n.p,{children:[`Removes only the temporary files created by this instance from the `,c.jsx(n.code,{children:`./ai-tmp`}),` directory, making cleanup safe for concurrent executions.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`tmp.removeFile()
`})}),`
`,c.jsx(n.h3,{id:`protected-helpers`,children:`Protected Helpers`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFileName(): string`}),` — Generates a unique, incremented file path (e.g., `,c.jsx(n.code,{children:`./ai-tmp/Prompt-1.txt`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};