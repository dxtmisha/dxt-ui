import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isEmpty - Check for null, undefined, or empty string`}),`
`,c.jsx(n.h1,{id:`isempty`,children:c.jsx(n.code,{children:`isEmpty`})}),`
`,c.jsxs(n.p,{children:[`A focused, deterministic type-guard utility that checks whether a value strictly equals `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),`, or an empty string (`,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Unlike general truthiness checks (`,c.jsx(n.code,{children:`!value`}),`), which intercept `,c.jsx(n.code,{children:`0`}),` and `,c.jsx(n.code,{children:`false`}),`, or `,c.jsx(n.code,{children:`isFilled()`}),`, which treats objects without own enumerable properties (such as `,c.jsx(n.code,{children:`Blob`}),`, `,c.jsx(n.code,{children:`File`}),`, and `,c.jsx(n.code,{children:`ArrayBuffer`}),`) as empty, `,c.jsx(n.code,{children:`isEmpty()`}),` strictly checks for nullish definitions and `,c.jsx(n.code,{children:`''`}),` while preserving numeric zeroes, booleans, and binary file payloads.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Any value to verify (optional).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`value is Undefined | ''`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when `,c.jsx(n.code,{children:`value`}),` is `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),`, or `,c.jsx(n.code,{children:`''`}),`, narrowing the variable in TypeScript to `,c.jsx(n.code,{children:`null | undefined | ''`}),` (and excluding those variants in the `,c.jsx(n.code,{children:`else`}),` branch).`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isEmpty } from '@dxtmisha/functional-basic'

isEmpty(undefined) // true
isEmpty(null) // true
isEmpty('') // true

// Preserves zeroes, booleans, whitespace, and binary objects
isEmpty(0) // false
isEmpty(false) // false
isEmpty(' ') // false
isEmpty(new Blob(['data'])) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};