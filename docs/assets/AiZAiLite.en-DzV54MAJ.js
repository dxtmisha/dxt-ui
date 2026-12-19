import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/AiZAiLite - Z.ai (Zhipu AI) Service Lite Class`}),`
`,c.jsx(n.h1,{id:`aizailite-class`,children:`AiZAiLite Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiZAiLite`}),` class is a lightweight implementation of `,c.jsx(n.code,{children:`AiOpenAiLite`}),` configured for Zhipu AI (Z.ai). It overrides the client initialization to redirect all requests to Z.ai's OpenAI-compatible endpoint.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`OpenAI Compatibility`}),` — inherits all capabilities of `,c.jsx(n.code,{children:`AiOpenAiLite`}),` including text generation, prompt buffers, and multimodal structures.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dedicated Endpoint`}),` — automatically configures the OpenAI client with the Z.ai base URL (`,c.jsx(n.code,{children:`https://api.z.ai/api/paas/v4`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`AiZAiLite`}),` requires manual credentials injection through the constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — The API key for the Z.ai service.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — The initial model identifier (e.g., 'glm-4').`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiZAiLite } from '@dxtmisha/scripts'

const ai = new AiZAiLite(process.env.ZAI_API_KEY, 'glm-4')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`internal-implementation-hooks`,children:`Internal Implementation Hooks`}),`
`,c.jsxs(n.p,{children:[`This class overrides the initialization hook of `,c.jsx(n.code,{children:`AiOpenAiLite`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Instantiates the `,c.jsx(n.code,{children:`OpenAI`}),` client with Z.ai's base URL and the provided key.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};