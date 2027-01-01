import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/AiGoogleCli - Auto-configured Google Gemini AI via CLI`}),`
`,c.jsx(n.h1,{id:`aigooglecli-class`,children:`AiGoogleCli Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`AiGoogleCli`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`A high-level implementation for interacting with Google's Gemini AI via a system command-line interface. The `,c.jsx(n.code,{children:`AiGoogleCli`}),` class extends `,c.jsx(n.code,{children:`AiGoogleCliLite`}),` and simplifies the process by automatically loading the required API key and model identifier from the project's configuration settings (`,c.jsx(n.code,{children:`getConfigAi()`}),`).`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`This implementation requires the `,c.jsx(n.code,{children:`gemini`}),` CLI utility to be installed and accessible in the system path.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Configuration`}),` — no manual initialization of keys or models is needed; it pulls everything from the project environment.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`CLI-based Execution`}),` — leverages shell commands to perform AI requests, making it suitable for specific build environments.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Temporary File Management`}),` — handles the creation and cleanup of temporary prompt files (`,c.jsx(n.code,{children:`./ai-tmp`}),`) automatically.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Concise Outputs`}),` — uses optimized CLI flags to ensure the AI returns direct answers without conversational preamble.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiGoogleCli`}),` class is ready to use without any constructor arguments.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const ai = new AiGoogleCli()

// Generate a response using project-defined settings
const response = await ai.generate('Summarize the changes in the project.')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`generation`,children:`Generation`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`generate(contents: string): Promise<string>`}),` — (Inherited) Analyzes input, manages temporary files, and executes the CLI command to get a response.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKey(key: string): this`}),` — (Inherited) Manually overrides the API key if necessary.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setModel(model: string): this`}),` — (Inherited) Switches to a different model ID.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`context-building`,children:`Context Building`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addPrompt(prompt: string): void`}),` — (Inherited) Sets a persistent text prefix for system instructions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addContent(content: string): this`}),` — (Inherited) Adds a text part to the cumulative request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetPrompt(): void`}),` — (Inherited) Clears the persistent prefix.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetContents(): this`}),` — (Inherited) Clears all accumulated text parts.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`limitations`,children:`Limitations`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Multimodal Support`}),` — like its base class, this implementation does not currently support image inputs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`System Dependencies`}),` — requires the `,c.jsx(n.code,{children:`gemini`}),` CLI tool and appropriate file system permissions for temporary data.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};