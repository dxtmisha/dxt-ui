import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/AiClaudeLite - Claude AI Service Lite Class`}),`
`,c.jsx(n.h1,{id:`aiclaudelite-class`,children:`AiClaudeLite Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`AiClaudeLite`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiClaudeLite`}),` class is a lightweight implementation of `,c.jsx(n.code,{children:`AiAbstract`}),` that wraps the Anthropic SDK. It provides support for prompt context accumulation, multimodal inputs (images), and robust text generation using Claude models.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Multimodal Support`}),` — converts accumulated images into Anthropic's expected base64 format for image content blocks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Structured Content Processing`}),` — formats both plain text and base64 images into structured message content before making request calls.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Text Extraction`}),` — parses Anthropic's message content block array and joins text blocks to return a clean string result.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`AiClaudeLite`}),` requires manual credentials injection through the constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — The API key for the Anthropic service.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — The initial model identifier (e.g., 'claude-3-5-sonnet-20241022').`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const ai = new AiClaudeLite(process.env.ANTHROPIC_API_KEY, 'claude-3-5-sonnet-20241022')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`internal-implementation-hooks`,children:`Internal Implementation Hooks`}),`
`,c.jsxs(n.p,{children:[`These protected methods implement the required extension interface of `,c.jsx(n.code,{children:`AiAbstract`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Initializes the `,c.jsx(n.code,{children:`Anthropic`}),` client instance using the provided key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toImages(): any`}),` — Translates accumulated `,c.jsx(n.code,{children:`images`}),` into the structured `,c.jsx(n.code,{children:`{ type: 'image', source: { ... } }`}),` array for Claude.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toContents(): any`}),` — Translates accumulated additional `,c.jsx(n.code,{children:`contents`}),` into the structured `,c.jsx(n.code,{children:`{ type: 'text', text: content }`}),` array.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Performs the `,c.jsx(n.code,{children:`messages.create`}),` API call, passing all formatted blocks, and parses the text response.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};