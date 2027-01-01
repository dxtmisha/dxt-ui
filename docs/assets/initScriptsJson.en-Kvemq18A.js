import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/nitro-basic/Functions/initScriptsJson - Hydration Scripts Generation`}),`
`,c.jsx(r.h1,{id:`initscriptsjson`,children:c.jsx(r.code,{children:`initScriptsJson`})}),`
`,c.jsxs(r.p,{children:[`A function to generate the JSON scripts required for data hydration on the client side. It collects the current state from `,c.jsx(r.code,{children:`ServerStorage`}),` and `,c.jsx(r.code,{children:`Api`}),` hydration data, combining them into a single string of HTML scripts.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`string`}),` — A string containing JSON scripts (e.g., `,c.jsx(r.code,{children:`<script type="application/json">...<\/script>`}),`).`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { initScriptsJson } from '@dxtmisha/nitro-basic'

const hydrationScripts = initScriptsJson()
// Insert hydrationScripts into your HTML template before the closing </body> tag
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};