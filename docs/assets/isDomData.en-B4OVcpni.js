import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/isDomData - Check environment for Data URL`}),`
`,c.jsx(r.h1,{id:`isdomdata`,children:c.jsx(r.code,{children:`isDomData`})}),`
`,c.jsxs(r.p,{children:[`A straightforward utility that verifies whether the current execution context operates within a location (`,c.jsx(r.code,{children:`location.href`}),`) prefixed by the `,c.jsx(r.code,{children:`data:`}),` schema constraint. This proves highly useful for isolating environments running inline scripts via data-URIs or rendering distinct sandboxes (like specific `,c.jsx(r.code,{children:`iframes`}),`).`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Parameters:`}),`
This function does not accept any arguments.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`boolean`}),` — Returns `,c.jsx(r.code,{children:`true`}),` if the global document's URL originates from `,c.jsx(r.code,{children:`data:`}),`, yielding `,c.jsx(r.code,{children:`false`}),` in any other scenario.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { isDomData } from '@dxtmisha/functional-basic'

// Executing code natively on 'https://example.com'
console.log(isDomData()) // false

// Executing script bundled inside a 'data:text/html,...' instance
console.log(isDomData()) // true
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};