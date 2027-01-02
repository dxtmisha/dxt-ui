import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Browser & Web API/isOnLine - Check if device is online`}),`
`,c.jsx(t.h1,{id:`isonline`,children:c.jsx(t.code,{children:`isOnLine`})}),`
`,c.jsx(t.p,{children:`A simple utility to determine the device's current connectivity status.`}),`
`,c.jsxs(t.p,{children:[`This function checks the `,c.jsx(t.code,{children:`navigator.onLine`}),` property. If the environment is not a browser (e.g., during Server-Side Rendering), it returns `,c.jsx(t.code,{children:`true`}),` by default to ensure that any network-dependent logic is not prematurely blocked.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` if the device is online or if the environment is not a browser. Returns `,c.jsx(t.code,{children:`false`}),` if the device is explicitly offline.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isOnLine } from '@dxtmisha/functional-basic'

if (isOnLine()) {
  console.log('Device is online!')
} else {
  console.log('Device is offline.')
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};