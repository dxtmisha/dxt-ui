import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/nitro-basic/Functions/initApi - API Client Initialization`}),`
`,c.jsx(r.h1,{id:`initapi`,children:c.jsx(r.code,{children:`initApi`})}),`
`,c.jsx(r.p,{children:`A utility function that initializes the API client for the current request on the server. It sets the base origin extracted from the request object to ensure that absolute URLs are correctly formed when making API requests during server-side rendering (SSR).`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`request: Request`}),` — The incoming server HTTP request object.`]}),`
`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Usage Example:`})}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { initApi } from '@dxtmisha/nitro-basic'

export default defineEventHandler((event) => {
  const request = toWebRequest(event)
  initApi(request)
  
  // Now the Api client is configured with the correct origin
})
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};