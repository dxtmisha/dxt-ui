import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/isDomData - Check environment for Data URL`}),`
`,c.jsx(n.h1,{id:`isdomdata`,children:c.jsx(n.code,{children:`isDomData`})}),`
`,c.jsxs(n.p,{children:[`A straightforward utility that verifies whether the current execution context operates within a location (`,c.jsx(n.code,{children:`location.href`}),`) prefixed by the `,c.jsx(n.code,{children:`data:`}),` schema constraint. This proves highly useful for isolating environments running inline scripts via data-URIs or rendering distinct sandboxes (like specific `,c.jsx(n.code,{children:`iframes`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),`
This function does not accept any arguments.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` if the global document's URL originates from `,c.jsx(n.code,{children:`data:`}),`, yielding `,c.jsx(n.code,{children:`false`}),` in any other scenario.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isDomData } from '@dxtmisha/functional-basic'

// Executing code natively on 'https://example.com'
console.log(isDomData()) // false

// Executing script bundled inside a 'data:text/html,...' instance
console.log(isDomData()) // true
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};