import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/AiGoogleCliLite - Google Gemini AI via CLI`}),`
`,c.jsx(n.h1,{id:`aigoogleclilite-class`,children:`AiGoogleCliLite Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`AiGoogleCliLite`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`A specialized implementation of the `,c.jsx(n.code,{children:`AiAbstract`}),` class that interacts with Google's Gemini AI using a system command-line interface (CLI). This approach is useful in environments where a direct SDK integration is not preferred or where existing CLI tools are leveraged.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`This implementation requires the `,c.jsx(n.code,{children:`gemini`}),` CLI utility to be installed and accessible in the system path.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`CLI-driven Workflow`}),` — executes requests by running the `,c.jsx(n.code,{children:`gemini`}),` CLI directly with an argument array via `,c.jsx(n.code,{children:`execFile`}),`, without a system shell.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Large Prompt Handling`}),` — automatically creates temporary files to pass large prompt contents to the CLI, avoiding command-line length limitations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Clean Execution`}),` — manages its own temporary storage (`,c.jsx(n.code,{children:`./ai-tmp`}),`) and performs cleanup after each request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`YOLO Mode`}),` — executes commands with strict output flags to ensure results are concise and free of conversational filler.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Initialize `,c.jsx(n.code,{children:`AiGoogleCliLite`}),` with your API key and intended model.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — your Google AI API key (passed to the CLI via environment variables).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — the model identifier for the Gemini CLI.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const ai = new AiGoogleCliLite('YOUR_API_KEY', 'gemini-1.5-flash')

// Generate a response
const response = await ai.generate('Review this code snippet.')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`generation`,children:`Generation`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`generate(contents: string): Promise<string>`}),` — the primary method for interaction. It compiles the context into temporary files, executes the CLI command, and returns the trimmed output.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKey(key: string): this`}),` — updates the API key for subsequent CLI calls.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setModel(model: string): this`}),` — switches the active model ID.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`context-building`,children:`Context Building`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addPrompt(prompt: string): void`}),` — sets a persistent text prefix.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addContent(content: string): this`}),` — adds a text part to the cumulative prompt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetPrompt(): void`}),` — clears the persistent prefix.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetContents(): this`}),` — clears all accumulated text parts.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`limitations`,children:`Limitations`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Images`}),` — currently, the CLI implementation does not support image passing (`,c.jsx(n.code,{children:`addImage`}),` will have no effect on the generation).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Environment`}),` — relies on the availability of the `,c.jsx(n.code,{children:`execFile`}),` function and the filesystem for temporary storage.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};