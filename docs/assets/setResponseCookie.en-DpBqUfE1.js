import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/nitro-basic/Functions/setResponseCookie - Writing a cookie into response headers`}),`
`,c.jsx(r.h1,{id:`setresponsecookie`,children:c.jsx(r.code,{children:`setResponseCookie`})}),`
`,c.jsxs(r.p,{children:[`Writes a cookie into the `,c.jsx(r.code,{children:`Set-Cookie`}),` headers of a response. If a cookie with the same key is already there, it is replaced instead of duplicated (when the runtime supports `,c.jsx(r.code,{children:`Headers.getSetCookie`}),`).`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`headers: Headers`}),` — response headers.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`key: string`}),` — cookie name used to find the existing value.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`cookie: string`}),` — complete `,c.jsx(r.code,{children:`Set-Cookie`}),` string.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`example`,children:`Example`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { setResponseCookie } from '@dxtmisha/nitro-basic'

const headers = new Headers()

setResponseCookie(headers, 'theme', 'theme=dark; Path=/')
setResponseCookie(headers, 'theme', 'theme=light; Path=/') // replaces the first one
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};