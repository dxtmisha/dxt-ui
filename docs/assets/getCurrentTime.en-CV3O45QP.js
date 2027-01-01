import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={blockquote:`blockquote`,code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Datetime/getCurrentTime - Get current time`}),`
`,c.jsx(r.h1,{id:`getcurrenttime`,children:c.jsx(r.code,{children:`getCurrentTime`})}),`
`,c.jsx(r.p,{children:`Returns the current time in milliseconds.`}),`
`,c.jsxs(r.blockquote,{children:[`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Warning (SSR):`}),` Using this function for rendering in SSR will almost certainly lead to hydration mismatches because the timestamp on the server will differ from the timestamp on the client.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[`The function is a wrapper around `,c.jsx(r.code,{children:`Date.now()`}),` and allows you to quickly get a timestamp.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`number`}),` — Current time in milliseconds.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getCurrentTime } from '@dxtmisha/functional-basic'

const time = getCurrentTime()
// Result: 1710498600000 (example)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};