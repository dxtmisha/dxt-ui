import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/nitro-basic/Functions/initScriptsJson - Hydration Scripts Generation`}),`
`,c.jsx(t.h1,{id:`initscriptsjson`,children:c.jsx(t.code,{children:`initScriptsJson`})}),`
`,c.jsxs(t.p,{children:[`A function to generate the JSON scripts required for data hydration on the client side. It collects the current state from `,c.jsx(t.code,{children:`ServerStorage`}),` and `,c.jsx(t.code,{children:`Api`}),` hydration data, combining them into a single string of HTML scripts.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`string`}),` — A string containing JSON scripts (e.g., `,c.jsx(t.code,{children:`<script type="application/json">...<\/script>`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { initScriptsJson } from '@dxtmisha/nitro-basic'

const hydrationScripts = initScriptsJson()
// Insert hydrationScripts into your HTML template before the closing </body> tag
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};