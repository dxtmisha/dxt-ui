import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Browser & Web API/isOnLine - Check if device is online`}),`
`,c.jsx(r.h1,{id:`isonline`,children:c.jsx(r.code,{children:`isOnLine`})}),`
`,c.jsx(r.p,{children:`A simple utility to determine the device's current connectivity status.`}),`
`,c.jsxs(r.p,{children:[`This function checks the `,c.jsx(r.code,{children:`navigator.onLine`}),` property. If the environment is not a browser (e.g., during Server-Side Rendering), it returns `,c.jsx(r.code,{children:`true`}),` by default to ensure that any network-dependent logic is not prematurely blocked.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`boolean`}),` — Returns `,c.jsx(r.code,{children:`true`}),` if the device is online or if the environment is not a browser. Returns `,c.jsx(r.code,{children:`false`}),` if the device is explicitly offline.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { isOnLine } from '@dxtmisha/functional-basic'

if (isOnLine()) {
  console.log('Device is online!')
} else {
  console.log('Device is offline.')
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};