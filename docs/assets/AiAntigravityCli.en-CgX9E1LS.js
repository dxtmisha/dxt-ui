import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/AiAntigravityCli - Auto-configured Google Antigravity AI via CLI`}),`
`,c.jsx(t.h1,{id:`aiantigravitycli-class`,children:`AiAntigravityCli Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`AiAntigravityCli`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`A high-level implementation for interacting with Google Antigravity AI via the `,c.jsx(t.code,{children:`agy`}),` command-line interface. The `,c.jsx(t.code,{children:`AiAntigravityCli`}),` class extends `,c.jsx(t.code,{children:`AiAntigravityCliLite`}),` and simplifies workflow by automatically loading the required API key and model identifier from the project's configuration settings (`,c.jsx(t.code,{children:`getConfigAi()`}),`).`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`This implementation requires the `,c.jsx(t.code,{children:`agy`}),` CLI utility to be installed and accessible in the system path.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Configuration`}),` — no manual initialization needed; reads credentials and model settings directly from project configuration (`,c.jsx(t.code,{children:`design.config.json`}),` / `,c.jsx(t.code,{children:`design.config.local.json`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Direct CLI Execution`}),` — invokes `,c.jsx(t.code,{children:`agy`}),` directly without a system shell for reliable execution.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Temporary File Pipeline`}),` — manages the creation and cleanup of temporary prompt files (`,c.jsx(t.code,{children:`ApiTmp`}),`) automatically.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Concise Outputs`}),` — applies the `,c.jsx(t.code,{children:`--yolo`}),` flag and instructions to ensure direct answers without chat preamble.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiAntigravityCli`}),` class is ready to use without constructor arguments.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiAntigravityCli()

// Generate a response using project-defined settings
const response = await ai.generate('Generate a TypeScript interface for this component.')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`generation`,children:`Generation`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`generate(contents: string): Promise<string>`}),` — (Inherited) Analyzes input, manages temporary prompt files, and executes the `,c.jsx(t.code,{children:`agy`}),` CLI command to retrieve output.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKey(key: string): this`}),` — (Inherited) Manually overrides the API key if necessary.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setModel(model: string): this`}),` — (Inherited) Switches the active model identifier.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`context-building`,children:`Context Building`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addPrompt(prompt: string): void`}),` — (Inherited) Sets a persistent text prefix for system instructions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addContent(content: string): this`}),` — (Inherited) Appends a text segment to the cumulative request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetPrompt(): void`}),` — (Inherited) Clears the persistent prompt prefix.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetContents(): this`}),` — (Inherited) Clears all accumulated text segments.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`limitations`,children:`Limitations`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Multimodal Support`}),` — this CLI-based implementation currently does not support image inputs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`System Dependencies`}),` — requires the `,c.jsx(t.code,{children:`agy`}),` CLI tool installed and accessible in the system PATH.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};