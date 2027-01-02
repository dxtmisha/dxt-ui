import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Arrays & Collections/setValues - Managing the list of selected values`}),`
`,c.jsx(t.h1,{id:`setvalues`,children:c.jsx(t.code,{children:`setValues`})}),`
`,c.jsx(t.p,{children:`Handles updating selected values based on the selection mode (single or multiple). Allows adding, removing, or replacing values with support for maximum element constraints.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selected?: T | T[] | null`}),` — The current selected values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T`}),` — The new value to process.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: SetValuesOptions`}),` — An object with settings:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`multiple?: boolean`}),` — Multiple selection mode (defaults to `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxlength?: number`}),` — Maximum number of elements for multiple selection (defaults to `,c.jsx(t.code,{children:`0`}),` — unlimited).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`alwaysChange?: boolean`}),` — Forced value replacement flag (defaults to `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`notEmpty?: boolean`}),` — Prevents the list from being completely cleared (defaults to `,c.jsx(t.code,{children:`false`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`T | T[] | undefined`}),` — The new state of selected values.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setValues } from '@dxtmisha/functional-basic'

// Single selection
console.log(setValues(1, 2)) // 2

// Multiple selection (toggle)
let list = [1, 2]
list = setValues(list, 2, { multiple: true }) // [1] (removal of existing)
list = setValues(list, 3, { multiple: true }) // [1, 3] (addition of new)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};