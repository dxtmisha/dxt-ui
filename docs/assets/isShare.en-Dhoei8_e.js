import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Browser & Web API/isShare - Check for Web Share API support`}),`
`,c.jsx(r.h1,{id:`isshare`,children:c.jsx(r.code,{children:`isShare`})}),`
`,c.jsx(r.p,{children:`Checks if the Web Share API is supported in the current environment.`}),`
`,c.jsxs(r.p,{children:[`Returns `,c.jsx(r.code,{children:`false`}),` outside a DOM runtime, when `,c.jsx(r.code,{children:`navigator`}),` is unavailable, or when `,c.jsx(r.code,{children:`navigator.share`}),` is absent. The check does not call `,c.jsx(r.code,{children:`share()`}),` or `,c.jsx(r.code,{children:`canShare()`}),` and does not validate specific data, permissions, or the user activation required by the browser for a share operation.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`boolean`}),` — `,c.jsx(r.code,{children:`true`}),` if the Web Share API is supported, otherwise `,c.jsx(r.code,{children:`false`}),`.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { isShare } from '@dxtmisha/functional-basic'

if (isShare()) {
  console.log('Sharing is supported!')
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};