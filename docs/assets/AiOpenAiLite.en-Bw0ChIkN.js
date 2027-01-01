import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/AiOpenAiLite - OpenAI Service Lite Class`}),`
`,c.jsx(t.h1,{id:`aiopenailite-class`,children:`AiOpenAiLite Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`AiOpenAiLite`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiOpenAiLite`}),` class is a lightweight implementation of `,c.jsx(t.code,{children:`AiAbstract`}),` that wraps the OpenAI SDK. It provides comprehensive support for prompt context accumulation, multimodal base64 image conversion, and robust chat completion.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Multimodal Support`}),` — parses accumulated images into the data URL structure (`,c.jsx(t.code,{children:`data:mime;base64,data`}),`) required by OpenAI's `,c.jsx(t.code,{children:`image_url`}),` block interface.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Structured Content Processing`}),` — formats both plain text statements and image blocks into a unified user payload list before requesting completions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Standard SDK Integration`}),` — directly invokes the native `,c.jsx(t.code,{children:`chat.completions.create`}),` endpoint and handles choices safely.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`AiOpenAiLite`}),` requires manual credentials injection through the constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — The API key for the OpenAI service.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — The initial model identifier (e.g., 'gpt-4o').`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiOpenAiLite(process.env.OPENAI_API_KEY, 'gpt-4o')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`internal-implementation-hooks`,children:`Internal Implementation Hooks`}),`
`,c.jsxs(t.p,{children:[`These protected methods implement the required extension interface of `,c.jsx(t.code,{children:`AiAbstract`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Initializes the `,c.jsx(t.code,{children:`OpenAI`}),` client instance using the provided key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toImages(): any`}),` — Translates accumulated `,c.jsx(t.code,{children:`images`}),` into structured `,c.jsx(t.code,{children:`{ type: 'image_url', image_url: { url: ... } }`}),` arrays.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toContents(): any`}),` — Translates accumulated additional `,c.jsx(t.code,{children:`contents`}),` into structured `,c.jsx(t.code,{children:`{ type: 'text', text: content }`}),` arrays.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Performs the chat completions API call and extracts the text content from the first response choice safely.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};