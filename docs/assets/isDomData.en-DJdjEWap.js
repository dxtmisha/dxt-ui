import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/isDomData - Check environment for Data URL`}),`
`,c.jsx(t.h1,{id:`isdomdata`,children:c.jsx(t.code,{children:`isDomData`})}),`
`,c.jsxs(t.p,{children:[`A straightforward utility that verifies whether the current execution context operates within a location (`,c.jsx(t.code,{children:`location.href`}),`) prefixed by the `,c.jsx(t.code,{children:`data:`}),` schema constraint. This proves highly useful for isolating environments running inline scripts via data-URIs or rendering distinct sandboxes (like specific `,c.jsx(t.code,{children:`iframes`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),`
This function does not accept any arguments.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` if the global document's URL originates from `,c.jsx(t.code,{children:`data:`}),`, yielding `,c.jsx(t.code,{children:`false`}),` in any other scenario.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isDomData } from '@dxtmisha/functional-basic'

// Executing code natively on 'https://example.com'
console.log(isDomData()) // false

// Executing script bundled inside a 'data:text/html,...' instance
console.log(isDomData()) // true
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};