import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isEmpty - Check for null, undefined, or empty string`}),`
`,c.jsx(t.h1,{id:`isempty`,children:c.jsx(t.code,{children:`isEmpty`})}),`
`,c.jsxs(t.p,{children:[`A focused, deterministic type-guard utility that checks whether a value strictly equals `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`, or an empty string (`,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Unlike general truthiness checks (`,c.jsx(t.code,{children:`!value`}),`), which intercept `,c.jsx(t.code,{children:`0`}),` and `,c.jsx(t.code,{children:`false`}),`, or `,c.jsx(t.code,{children:`isFilled()`}),`, which treats objects without own enumerable properties (such as `,c.jsx(t.code,{children:`Blob`}),`, `,c.jsx(t.code,{children:`File`}),`, and `,c.jsx(t.code,{children:`ArrayBuffer`}),`) as empty, `,c.jsx(t.code,{children:`isEmpty()`}),` strictly checks for nullish definitions and `,c.jsx(t.code,{children:`''`}),` while preserving numeric zeroes, booleans, and binary file payloads.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Any value to verify (optional).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`value is Undefined | ''`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when `,c.jsx(t.code,{children:`value`}),` is `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`, or `,c.jsx(t.code,{children:`''`}),`, narrowing the variable in TypeScript to `,c.jsx(t.code,{children:`null | undefined | ''`}),` (and excluding those variants in the `,c.jsx(t.code,{children:`else`}),` branch).`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isEmpty } from '@dxtmisha/functional-basic'

isEmpty(undefined) // true
isEmpty(null) // true
isEmpty('') // true

// Preserves zeroes, booleans, whitespace, and binary objects
isEmpty(0) // false
isEmpty(false) // false
isEmpty(' ') // false
isEmpty(new Blob(['data'])) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};