import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,p:`p`,strong:`strong`,...i(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/figma-code/Functions/setupStorage - Setup shared storage handlers`}),`
`,l.jsx(r.h1,{id:`setupstorage`,children:l.jsx(r.code,{children:`setupStorage`})}),`
`,l.jsx(r.p,{children:`A utility for setting up request handlers for Figma's shared storage. It connects UI requests (GET/SET) with the actual read and write operations in the plugin, supporting optional object identifiers (e.g., node IDs).`}),`
`,l.jsxs(r.p,{children:[l.jsx(r.strong,{children:`Parameters:`}),`
None.`]}),`
`,l.jsxs(r.p,{children:[l.jsx(r.strong,{children:`Returns:`}),`
`,l.jsx(r.code,{children:`void`})]}),`
`,l.jsx(r.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { setupStorage } from '@dxtmisha/figma-code'

// Initialization in the main part of the plugin (typically code.ts)
setupStorage()

// Now the UI can use fetchStorage and sendStorage 
// to interact with Figma's shared storage.
`})]})}function e(n={}){let{wrapper:r}={...i(),...n.components};return r?l.jsx(r,{...n,children:l.jsx(o,{...n})}):o(n)}var l;function u(){return(u=n((()=>{l=t(),r(),a()})))()}u();export{e as default};