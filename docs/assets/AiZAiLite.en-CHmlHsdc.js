import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/AiZAiLite - Z.ai (Zhipu AI) Service Lite Class`}),`
`,c.jsx(t.h1,{id:`aizailite-class`,children:`AiZAiLite Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`AiZAiLite`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiZAiLite`}),` class is a lightweight implementation of `,c.jsx(t.code,{children:`AiOpenAiLite`}),` configured for Zhipu AI (Z.ai). It overrides the client initialization to redirect all requests to Z.ai's OpenAI-compatible endpoint.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`OpenAI Compatibility`}),` — inherits all capabilities of `,c.jsx(t.code,{children:`AiOpenAiLite`}),` including text generation, prompt buffers, and multimodal structures.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dedicated Endpoint`}),` — automatically configures the OpenAI client with the Z.ai base URL (`,c.jsx(t.code,{children:`https://api.z.ai/api/paas/v4`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`AiZAiLite`}),` requires manual credentials injection through the constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — The API key for the Z.ai service.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — The initial model identifier (e.g., 'glm-4').`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiZAiLite(process.env.ZAI_API_KEY, 'glm-4')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`internal-implementation-hooks`,children:`Internal Implementation Hooks`}),`
`,c.jsxs(t.p,{children:[`This class overrides the initialization hook of `,c.jsx(t.code,{children:`AiOpenAiLite`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Instantiates the `,c.jsx(t.code,{children:`OpenAI`}),` client with Z.ai's base URL and the provided key.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};