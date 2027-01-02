import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/AiAntigravityCliLite - Lightweight Google Antigravity AI CLI Class`}),`
`,c.jsx(t.h1,{id:`aiantigravityclilite-class`,children:`AiAntigravityCliLite Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`AiAntigravityCliLite`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`A dedicated lightweight implementation of `,c.jsx(t.code,{children:`AiAbstract`}),` that interfaces with Google Antigravity AI via the `,c.jsx(t.code,{children:`agy`}),` command-line utility.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`This implementation requires the `,c.jsx(t.code,{children:`agy`}),` CLI utility to be installed and accessible in your system PATH.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Direct CLI Execution`}),` — executes requests via `,c.jsx(t.code,{children:`execFile`}),` (`,c.jsx(t.code,{children:`node:child_process`}),`) without an intermediate shell.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Large Context Streaming`}),` — writes large prompt payloads to temporary files using `,c.jsx(t.code,{children:`ApiTmp`}),`, bypassing terminal argument size limits.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Resource Cleanup`}),` — ensures prompt files are removed immediately upon receiving output or on failure.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`YOLO Mode`}),` — enforces `,c.jsx(t.code,{children:`--yolo`}),` execution and direct, non-conversational code output.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Instantiate `,c.jsx(t.code,{children:`AiAntigravityCliLite`}),` by passing the API key, model ID, and optional configuration to the constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — API key (passed to the CLI process via environment variables).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — Model identifier for Antigravity CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config?: Record<string, any>`}),` — Optional configuration record.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiAntigravityCliLite('YOUR_API_KEY', 'gemini-3.7-flash')

// Generate output
const response = await ai.generate('Analyze the package architecture.')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`generation`,children:`Generation`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`generate(contents: string): Promise<string>`}),` — Primary execution method. Compiles accumulated context to temporary files, executes the `,c.jsx(t.code,{children:`agy`}),` command, and returns the response.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKey(key: string): this`}),` — Updates the API key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setModel(model: string): this`}),` — Switches the active model identifier.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`context-building`,children:`Context Building`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addPrompt(prompt: string): void`}),` — Sets a persistent system prompt prefix.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addContent(content: string): this`}),` — Appends a text part to the cumulative context.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetPrompt(): void`}),` — Clears the persistent prompt prefix.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetContents(): this`}),` — Clears all accumulated text segments.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`limitations`,children:`Limitations`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Images`}),` — image attachments are currently ignored in CLI execution mode.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Environment`}),` — requires the `,c.jsx(t.code,{children:`agy`}),` binary in system PATH.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};