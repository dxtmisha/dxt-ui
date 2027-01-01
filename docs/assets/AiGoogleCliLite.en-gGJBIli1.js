import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/AiGoogleCliLite - Google Gemini AI via CLI`}),`
`,c.jsx(t.h1,{id:`aigoogleclilite-class`,children:`AiGoogleCliLite Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`AiGoogleCliLite`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`A specialized implementation of the `,c.jsx(t.code,{children:`AiAbstract`}),` class that interacts with Google's Gemini AI using a system command-line interface (CLI). This approach is useful in environments where a direct SDK integration is not preferred or where existing CLI tools are leveraged.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`This implementation requires the `,c.jsx(t.code,{children:`gemini`}),` CLI utility to be installed and accessible in the system path.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`CLI-driven Workflow`}),` — executes requests by running the `,c.jsx(t.code,{children:`gemini`}),` CLI directly with an argument array via `,c.jsx(t.code,{children:`execFile`}),`, without a system shell.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Large Prompt Handling`}),` — automatically creates temporary files to pass large prompt contents to the CLI, avoiding command-line length limitations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Clean Execution`}),` — manages its own temporary storage (`,c.jsx(t.code,{children:`./ai-tmp`}),`) and performs cleanup after each request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`YOLO Mode`}),` — executes commands with strict output flags to ensure results are concise and free of conversational filler.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Initialize `,c.jsx(t.code,{children:`AiGoogleCliLite`}),` with your API key and intended model.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — your Google AI API key (passed to the CLI via environment variables).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — the model identifier for the Gemini CLI.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiGoogleCliLite('YOUR_API_KEY', 'gemini-1.5-flash')

// Generate a response
const response = await ai.generate('Review this code snippet.')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`generation`,children:`Generation`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`generate(contents: string): Promise<string>`}),` — the primary method for interaction. It compiles the context into temporary files, executes the CLI command, and returns the trimmed output.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKey(key: string): this`}),` — updates the API key for subsequent CLI calls.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setModel(model: string): this`}),` — switches the active model ID.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`context-building`,children:`Context Building`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addPrompt(prompt: string): void`}),` — sets a persistent text prefix.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addContent(content: string): this`}),` — adds a text part to the cumulative prompt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetPrompt(): void`}),` — clears the persistent prefix.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetContents(): this`}),` — clears all accumulated text parts.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`limitations`,children:`Limitations`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Images`}),` — currently, the CLI implementation does not support image passing (`,c.jsx(t.code,{children:`addImage`}),` will have no effect on the generation).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Environment`}),` — relies on the availability of the `,c.jsx(t.code,{children:`execFile`}),` function and the filesystem for temporary storage.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};