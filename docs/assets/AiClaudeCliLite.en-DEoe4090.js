import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/AiClaudeCliLite - Claude CLI Service Lite Class`}),`
`,c.jsx(n.h1,{id:`aiclaudeclilite-class`,children:`AiClaudeCliLite Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`AiClaudeCliLite`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiClaudeCliLite`}),` class is a lightweight implementation of `,c.jsx(n.code,{children:`AiAbstract`}),` that interacts with the official Claude CLI tool by executing it directly without a system shell. It manages temporary prompt files using `,c.jsx(n.code,{children:`ApiTmp`}),` to bypass terminal argument length limits.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`CLI Direct Execution`}),` — leverages `,c.jsx(n.code,{children:`execFile`}),` (`,c.jsx(n.code,{children:`node:child_process`}),`) to invoke the `,c.jsx(n.code,{children:`claude`}),` CLI directly, without a system shell.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Temporary File Routing`}),` — utilizes `,c.jsx(n.code,{children:`ApiTmp`}),` to dump long prompts/contents into local `,c.jsx(n.code,{children:`.txt`}),` files, formatting references to them with `,c.jsx(n.code,{children:`@`}),` annotations to ensure reliable execution.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prompt Safety`}),` — passes the prompt as an argument array without shell interpolation, eliminating command injection risks, and enforces strict answering format (e.g., `,c.jsx(n.code,{children:`Output strictly the code/answer. No preamble, no chatter, no reasoning`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Resource Cleanup`}),` — automatically purges all temporary folders and files upon final response resolution or error.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`AiClaudeCliLite`}),` requires manual credentials injection through the constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — The API key for the Anthropic service.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — The initial model identifier.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const ai = new AiClaudeCliLite(process.env.ANTHROPIC_API_KEY, 'claude-3-5-sonnet-20241022')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`internal-implementation-hooks`,children:`Internal Implementation Hooks`}),`
`,c.jsxs(n.p,{children:[`These protected methods implement the required extension interface of `,c.jsx(n.code,{children:`AiAbstract`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Sets `,c.jsx(n.code,{children:`this.ai`}),` to an empty object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toImages(): any`}),` — Returns an empty array `,c.jsx(n.code,{children:`[]`}),` (image handling is ignored for CLI execution).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toContents(): any`}),` — Converts accumulated `,c.jsx(n.code,{children:`contents`}),` into temporary files using `,c.jsx(n.code,{children:`ApiTmp.createFile`}),` and returns their formatted paths.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Bundles all temporary files, builds the argument list, executes the CLI directly without a shell, and cleans up resources.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};