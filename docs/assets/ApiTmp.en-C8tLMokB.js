import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/ApiTmp - Temporary File Helper for AI prompts`}),`
`,c.jsx(t.h1,{id:`apitmp-class`,children:`ApiTmp Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`ApiTmp`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ApiTmp`}),` class is a helper utility designed to manage temporary prompt files on the filesystem under the `,c.jsx(t.code,{children:`./ai-tmp`}),` directory. It is primarily used by CLI-based AI services to dump large text inputs into text files to prevent terminal argument length violations.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Disk Buffering`}),` — writes large prompt blocks to the local disk during generation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unique Identifiers`}),` — increments a global file ID counter shared across all instances to prevent concurrent write collisions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Clean PURGE Actions`}),` — removes only the temporary files created by the instance, keeping files of concurrently running instances intact.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ApiTmp`}),` class can be instantiated directly.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const tmp = new ApiTmp()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`files-management`,children:`Files Management`}),`
`,c.jsx(t.h4,{id:`createfile`,children:c.jsx(t.code,{children:`createFile`})}),`
`,c.jsx(t.p,{children:`Writes prompt content to a uniquely numbered temporary file and returns a formatted command-line reference instruction.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`content: string`}),` — The text content of the prompt to write to disk.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` — A formatted path reference string (e.g., `,c.jsx(t.code,{children:`Please read the following file as it contains the prompt instructions: @./ai-tmp/Prompt-1.txt`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const promptReference = tmp.createFile('Hello Claude, please generate standard SCSS mixins.')
`})}),`
`,c.jsx(t.h4,{id:`removefile`,children:c.jsx(t.code,{children:`removeFile`})}),`
`,c.jsxs(t.p,{children:[`Removes only the temporary files created by this instance from the `,c.jsx(t.code,{children:`./ai-tmp`}),` directory, making cleanup safe for concurrent executions.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`tmp.removeFile()
`})}),`
`,c.jsx(t.h3,{id:`protected-helpers`,children:`Protected Helpers`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFileName(): string`}),` — Generates a unique, incremented file path (e.g., `,c.jsx(t.code,{children:`./ai-tmp/Prompt-1.txt`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};