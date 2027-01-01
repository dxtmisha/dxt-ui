import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/nitro-basic/Functions/getContextValue - Get Context Value`}),`
`,c.jsx(t.h1,{id:`getcontextvalue`,children:c.jsx(t.code,{children:`getContextValue`})}),`
`,c.jsx(t.p,{children:`A utility function that retrieves a specific value from the active Server-Side Rendering (SSR) application context by its key name.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — The key of the value to retrieve (e.g., `,c.jsx(t.code,{children:`'headers'`}),`, `,c.jsx(t.code,{children:`'storage'`}),`, or `,c.jsx(t.code,{children:`'cookie'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`T | undefined`}),` — The retrieved context value, or `,c.jsx(t.code,{children:`undefined`}),` if the context is not active or the key does not exist.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getContextValue } from '@dxtmisha/nitro-basic'

// Get cookie or headers from the active request context during SSR:
const cookies = getContextValue<string>('cookie')
const headers = getContextValue<Headers>('headers')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};