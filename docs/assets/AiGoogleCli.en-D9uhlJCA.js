import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/AiGoogleCli - Auto-configured Google Gemini AI via CLI`}),`
`,c.jsx(t.h1,{id:`aigooglecli-class`,children:`AiGoogleCli Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`AiGoogleCli`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`A high-level implementation for interacting with Google's Gemini AI via a system command-line interface. The `,c.jsx(t.code,{children:`AiGoogleCli`}),` class extends `,c.jsx(t.code,{children:`AiGoogleCliLite`}),` and simplifies the process by automatically loading the required API key and model identifier from the project's configuration settings (`,c.jsx(t.code,{children:`getConfigAi()`}),`).`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`This implementation requires the `,c.jsx(t.code,{children:`gemini`}),` CLI utility to be installed and accessible in the system path.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Configuration`}),` — no manual initialization of keys or models is needed; it pulls everything from the project environment.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`CLI-based Execution`}),` — leverages shell commands to perform AI requests, making it suitable for specific build environments.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Temporary File Management`}),` — handles the creation and cleanup of temporary prompt files (`,c.jsx(t.code,{children:`./ai-tmp`}),`) automatically.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Concise Outputs`}),` — uses optimized CLI flags to ensure the AI returns direct answers without conversational preamble.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiGoogleCli`}),` class is ready to use without any constructor arguments.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiGoogleCli()

// Generate a response using project-defined settings
const response = await ai.generate('Summarize the changes in the project.')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`generation`,children:`Generation`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`generate(contents: string): Promise<string>`}),` — (Inherited) Analyzes input, manages temporary files, and executes the CLI command to get a response.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKey(key: string): this`}),` — (Inherited) Manually overrides the API key if necessary.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setModel(model: string): this`}),` — (Inherited) Switches to a different model ID.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`context-building`,children:`Context Building`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addPrompt(prompt: string): void`}),` — (Inherited) Sets a persistent text prefix for system instructions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addContent(content: string): this`}),` — (Inherited) Adds a text part to the cumulative request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetPrompt(): void`}),` — (Inherited) Clears the persistent prefix.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetContents(): this`}),` — (Inherited) Clears all accumulated text parts.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`limitations`,children:`Limitations`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Multimodal Support`}),` — like its base class, this implementation does not currently support image inputs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`System Dependencies`}),` — requires the `,c.jsx(t.code,{children:`gemini`}),` CLI tool and appropriate file system permissions for temporary data.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};