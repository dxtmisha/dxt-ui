import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/AiAntigravityCliLite - Lightweight Google Antigravity AI CLI Class`}),`
`,c.jsx(n.h1,{id:`aiantigravityclilite-class`,children:`AiAntigravityCliLite Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`AiAntigravityCliLite`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`A dedicated lightweight implementation of `,c.jsx(n.code,{children:`AiAbstract`}),` that interfaces with Google Antigravity AI via the `,c.jsx(n.code,{children:`agy`}),` command-line utility.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`This implementation requires the `,c.jsx(n.code,{children:`agy`}),` CLI utility to be installed and accessible in your system PATH.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Direct CLI Execution`}),` — executes requests via `,c.jsx(n.code,{children:`execFile`}),` (`,c.jsx(n.code,{children:`node:child_process`}),`) without an intermediate shell.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Large Context Streaming`}),` — writes large prompt payloads to temporary files using `,c.jsx(n.code,{children:`ApiTmp`}),`, bypassing terminal argument size limits.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Resource Cleanup`}),` — ensures prompt files are removed immediately upon receiving output or on failure.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`YOLO Mode`}),` — enforces `,c.jsx(n.code,{children:`--yolo`}),` execution and direct, non-conversational code output.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Instantiate `,c.jsx(n.code,{children:`AiAntigravityCliLite`}),` by passing the API key, model ID, and optional configuration to the constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — API key (passed to the CLI process via environment variables).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — Model identifier for Antigravity CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config?: Record<string, any>`}),` — Optional configuration record.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const ai = new AiAntigravityCliLite('YOUR_API_KEY', 'gemini-3.7-flash')

// Generate output
const response = await ai.generate('Analyze the package architecture.')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`generation`,children:`Generation`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`generate(contents: string): Promise<string>`}),` — Primary execution method. Compiles accumulated context to temporary files, executes the `,c.jsx(n.code,{children:`agy`}),` command, and returns the response.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKey(key: string): this`}),` — Updates the API key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setModel(model: string): this`}),` — Switches the active model identifier.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`context-building`,children:`Context Building`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addPrompt(prompt: string): void`}),` — Sets a persistent system prompt prefix.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addContent(content: string): this`}),` — Appends a text part to the cumulative context.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetPrompt(): void`}),` — Clears the persistent prompt prefix.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetContents(): this`}),` — Clears all accumulated text segments.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`limitations`,children:`Limitations`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Images`}),` — image attachments are currently ignored in CLI execution mode.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Environment`}),` — requires the `,c.jsx(n.code,{children:`agy`}),` binary in system PATH.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};