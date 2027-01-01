import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/AiClaudeLite - Claude AI Service Lite Class`}),`
`,c.jsx(t.h1,{id:`aiclaudelite-class`,children:`AiClaudeLite Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`AiClaudeLite`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiClaudeLite`}),` class is a lightweight implementation of `,c.jsx(t.code,{children:`AiAbstract`}),` that wraps the Anthropic SDK. It provides support for prompt context accumulation, multimodal inputs (images), and robust text generation using Claude models.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Multimodal Support`}),` — converts accumulated images into Anthropic's expected base64 format for image content blocks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Structured Content Processing`}),` — formats both plain text and base64 images into structured message content before making request calls.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Text Extraction`}),` — parses Anthropic's message content block array and joins text blocks to return a clean string result.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`AiClaudeLite`}),` requires manual credentials injection through the constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — The API key for the Anthropic service.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — The initial model identifier (e.g., 'claude-3-5-sonnet-20241022').`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiClaudeLite(process.env.ANTHROPIC_API_KEY, 'claude-3-5-sonnet-20241022')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`internal-implementation-hooks`,children:`Internal Implementation Hooks`}),`
`,c.jsxs(t.p,{children:[`These protected methods implement the required extension interface of `,c.jsx(t.code,{children:`AiAbstract`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Initializes the `,c.jsx(t.code,{children:`Anthropic`}),` client instance using the provided key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toImages(): any`}),` — Translates accumulated `,c.jsx(t.code,{children:`images`}),` into the structured `,c.jsx(t.code,{children:`{ type: 'image', source: { ... } }`}),` array for Claude.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toContents(): any`}),` — Translates accumulated additional `,c.jsx(t.code,{children:`contents`}),` into the structured `,c.jsx(t.code,{children:`{ type: 'text', text: content }`}),` array.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Performs the `,c.jsx(t.code,{children:`messages.create`}),` API call, passing all formatted blocks, and parses the text response.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};