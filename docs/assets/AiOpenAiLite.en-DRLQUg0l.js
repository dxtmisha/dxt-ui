import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/AiOpenAiLite - OpenAI Service Lite Class`}),`
`,c.jsx(n.h1,{id:`aiopenailite-class`,children:`AiOpenAiLite Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`AiOpenAiLite`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiOpenAiLite`}),` class is a lightweight implementation of `,c.jsx(n.code,{children:`AiAbstract`}),` that wraps the OpenAI SDK. It provides comprehensive support for prompt context accumulation, multimodal base64 image conversion, and robust chat completion.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Multimodal Support`}),` — parses accumulated images into the data URL structure (`,c.jsx(n.code,{children:`data:mime;base64,data`}),`) required by OpenAI's `,c.jsx(n.code,{children:`image_url`}),` block interface.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Structured Content Processing`}),` — formats both plain text statements and image blocks into a unified user payload list before requesting completions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Standard SDK Integration`}),` — directly invokes the native `,c.jsx(n.code,{children:`chat.completions.create`}),` endpoint and handles choices safely.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`AiOpenAiLite`}),` requires manual credentials injection through the constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — The API key for the OpenAI service.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — The initial model identifier (e.g., 'gpt-4o').`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const ai = new AiOpenAiLite(process.env.OPENAI_API_KEY, 'gpt-4o')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`internal-implementation-hooks`,children:`Internal Implementation Hooks`}),`
`,c.jsxs(n.p,{children:[`These protected methods implement the required extension interface of `,c.jsx(n.code,{children:`AiAbstract`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Initializes the `,c.jsx(n.code,{children:`OpenAI`}),` client instance using the provided key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toImages(): any`}),` — Translates accumulated `,c.jsx(n.code,{children:`images`}),` into structured `,c.jsx(n.code,{children:`{ type: 'image_url', image_url: { url: ... } }`}),` arrays.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toContents(): any`}),` — Translates accumulated additional `,c.jsx(n.code,{children:`contents`}),` into structured `,c.jsx(n.code,{children:`{ type: 'text', text: content }`}),` arrays.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Performs the chat completions API call and extracts the text content from the first response choice safely.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};