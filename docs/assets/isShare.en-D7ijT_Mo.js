import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Browser & Web API/isShare - Check for Web Share API support`}),`
`,c.jsx(n.h1,{id:`isshare`,children:c.jsx(n.code,{children:`isShare`})}),`
`,c.jsx(n.p,{children:`Checks if the Web Share API is supported in the current environment.`}),`
`,c.jsxs(n.p,{children:[`Returns `,c.jsx(n.code,{children:`false`}),` outside a DOM runtime, when `,c.jsx(n.code,{children:`navigator`}),` is unavailable, or when `,c.jsx(n.code,{children:`navigator.share`}),` is absent. The check does not call `,c.jsx(n.code,{children:`share()`}),` or `,c.jsx(n.code,{children:`canShare()`}),` and does not validate specific data, permissions, or the user activation required by the browser for a share operation.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if the Web Share API is supported, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isShare } from '@dxtmisha/functional-basic'

if (isShare()) {
  console.log('Sharing is supported!')
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};