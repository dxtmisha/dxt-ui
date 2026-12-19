import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/nitro-basic/Functions/initScriptsJson - Hydration Scripts Generation`}),`
`,c.jsx(n.h1,{id:`initscriptsjson`,children:c.jsx(n.code,{children:`initScriptsJson`})}),`
`,c.jsxs(n.p,{children:[`A function to generate the JSON scripts required for data hydration on the client side. It collects the current state from `,c.jsx(n.code,{children:`ServerStorage`}),` and `,c.jsx(n.code,{children:`Api`}),` hydration data, combining them into a single string of HTML scripts.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`string`}),` — A string containing JSON scripts (e.g., `,c.jsx(n.code,{children:`<script type="application/json">...<\/script>`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { initScriptsJson } from '@dxtmisha/nitro-basic'

const hydrationScripts = initScriptsJson()
// Insert hydrationScripts into your HTML template before the closing </body> tag
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};