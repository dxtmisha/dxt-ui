import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/nitro-basic/Functions/getContextValue - Get Context Value`}),`
`,c.jsx(r.h1,{id:`getcontextvalue`,children:c.jsx(r.code,{children:`getContextValue`})}),`
`,c.jsx(r.p,{children:`A utility function that retrieves a specific value from the active Server-Side Rendering (SSR) application context by its key name.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`key: string`}),` — The key of the value to retrieve (e.g., `,c.jsx(r.code,{children:`'headers'`}),`, `,c.jsx(r.code,{children:`'storage'`}),`, or `,c.jsx(r.code,{children:`'cookie'`}),`).`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`T | undefined`}),` — The retrieved context value, or `,c.jsx(r.code,{children:`undefined`}),` if the context is not active or the key does not exist.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getContextValue } from '@dxtmisha/nitro-basic'

// Get cookie or headers from the active request context during SSR:
const cookies = getContextValue<string>('cookie')
const headers = getContextValue<Headers>('headers')
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};