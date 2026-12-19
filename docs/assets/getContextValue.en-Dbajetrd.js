import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/nitro-basic/Functions/getContextValue - Get Context Value`}),`
`,c.jsx(n.h1,{id:`getcontextvalue`,children:c.jsx(n.code,{children:`getContextValue`})}),`
`,c.jsx(n.p,{children:`A utility function that retrieves a specific value from the active Server-Side Rendering (SSR) application context by its key name.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — The key of the value to retrieve (e.g., `,c.jsx(n.code,{children:`'headers'`}),`, `,c.jsx(n.code,{children:`'storage'`}),`, or `,c.jsx(n.code,{children:`'cookie'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`T | undefined`}),` — The retrieved context value, or `,c.jsx(n.code,{children:`undefined`}),` if the context is not active or the key does not exist.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getContextValue } from '@dxtmisha/nitro-basic'

// Get cookie or headers from the active request context during SSR:
const cookies = getContextValue<string>('cookie')
const headers = getContextValue<Headers>('headers')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};