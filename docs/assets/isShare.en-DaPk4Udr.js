import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Browser & Web API/isShare - Check for Web Share API support`}),`
`,c.jsx(t.h1,{id:`isshare`,children:c.jsx(t.code,{children:`isShare`})}),`
`,c.jsx(t.p,{children:`Checks if the Web Share API is supported in the current environment.`}),`
`,c.jsxs(t.p,{children:[`Returns `,c.jsx(t.code,{children:`false`}),` outside a DOM runtime, when `,c.jsx(t.code,{children:`navigator`}),` is unavailable, or when `,c.jsx(t.code,{children:`navigator.share`}),` is absent. The check does not call `,c.jsx(t.code,{children:`share()`}),` or `,c.jsx(t.code,{children:`canShare()`}),` and does not validate specific data, permissions, or the user activation required by the browser for a share operation.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if the Web Share API is supported, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isShare } from '@dxtmisha/functional-basic'

if (isShare()) {
  console.log('Sharing is supported!')
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};