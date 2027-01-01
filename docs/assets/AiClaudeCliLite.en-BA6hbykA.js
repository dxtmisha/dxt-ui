import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/AiClaudeCliLite - Claude CLI Service Lite Class`}),`
`,c.jsx(t.h1,{id:`aiclaudeclilite-class`,children:`AiClaudeCliLite Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`AiClaudeCliLite`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiClaudeCliLite`}),` class is a lightweight implementation of `,c.jsx(t.code,{children:`AiAbstract`}),` that interacts with the official Claude CLI tool by executing it directly without a system shell. It manages temporary prompt files using `,c.jsx(t.code,{children:`ApiTmp`}),` to bypass terminal argument length limits.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`CLI Direct Execution`}),` — leverages `,c.jsx(t.code,{children:`execFile`}),` (`,c.jsx(t.code,{children:`node:child_process`}),`) to invoke the `,c.jsx(t.code,{children:`claude`}),` CLI directly, without a system shell.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Temporary File Routing`}),` — utilizes `,c.jsx(t.code,{children:`ApiTmp`}),` to dump long prompts/contents into local `,c.jsx(t.code,{children:`.txt`}),` files, formatting references to them with `,c.jsx(t.code,{children:`@`}),` annotations to ensure reliable execution.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Prompt Safety`}),` — passes the prompt as an argument array without shell interpolation, eliminating command injection risks, and enforces strict answering format (e.g., `,c.jsx(t.code,{children:`Output strictly the code/answer. No preamble, no chatter, no reasoning`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Resource Cleanup`}),` — automatically purges all temporary folders and files upon final response resolution or error.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`AiClaudeCliLite`}),` requires manual credentials injection through the constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — The API key for the Anthropic service.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — The initial model identifier.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiClaudeCliLite(process.env.ANTHROPIC_API_KEY, 'claude-3-5-sonnet-20241022')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`internal-implementation-hooks`,children:`Internal Implementation Hooks`}),`
`,c.jsxs(t.p,{children:[`These protected methods implement the required extension interface of `,c.jsx(t.code,{children:`AiAbstract`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Sets `,c.jsx(t.code,{children:`this.ai`}),` to an empty object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toImages(): any`}),` — Returns an empty array `,c.jsx(t.code,{children:`[]`}),` (image handling is ignored for CLI execution).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toContents(): any`}),` — Converts accumulated `,c.jsx(t.code,{children:`contents`}),` into temporary files using `,c.jsx(t.code,{children:`ApiTmp.createFile`}),` and returns their formatted paths.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Bundles all temporary files, builds the argument list, executes the CLI directly without a shell, and cleans up resources.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};