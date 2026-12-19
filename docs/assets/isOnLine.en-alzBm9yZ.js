import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Browser & Web API/isOnLine - Check if device is online`}),`
`,c.jsx(n.h1,{id:`isonline`,children:c.jsx(n.code,{children:`isOnLine`})}),`
`,c.jsx(n.p,{children:`A simple utility to determine the device's current connectivity status.`}),`
`,c.jsxs(n.p,{children:[`This function checks the `,c.jsx(n.code,{children:`navigator.onLine`}),` property. If the environment is not a browser (e.g., during Server-Side Rendering), it returns `,c.jsx(n.code,{children:`true`}),` by default to ensure that any network-dependent logic is not prematurely blocked.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` if the device is online or if the environment is not a browser. Returns `,c.jsx(n.code,{children:`false`}),` if the device is explicitly offline.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isOnLine } from '@dxtmisha/functional-basic'

if (isOnLine()) {
  console.log('Device is online!')
} else {
  console.log('Device is offline.')
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};