import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Arrays & Collections/setValues - Managing the list of selected values`}),`
`,c.jsx(n.h1,{id:`setvalues`,children:c.jsx(n.code,{children:`setValues`})}),`
`,c.jsx(n.p,{children:`Handles updating selected values based on the selection mode (single or multiple). Allows adding, removing, or replacing values with support for maximum element constraints.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selected?: T | T[] | null`}),` — The current selected values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — The new value to process.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: SetValuesOptions`}),` — An object with settings:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`multiple?: boolean`}),` — Multiple selection mode (defaults to `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxlength?: number`}),` — Maximum number of elements for multiple selection (defaults to `,c.jsx(n.code,{children:`0`}),` — unlimited).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`alwaysChange?: boolean`}),` — Forced value replacement flag (defaults to `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`notEmpty?: boolean`}),` — Prevents the list from being completely cleared (defaults to `,c.jsx(n.code,{children:`false`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`T | T[] | undefined`}),` — The new state of selected values.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setValues } from '@dxtmisha/functional-basic'

// Single selection
console.log(setValues(1, 2)) // 2

// Multiple selection (toggle)
let list = [1, 2]
list = setValues(list, 2, { multiple: true }) // [1] (removal of existing)
list = setValues(list, 3, { multiple: true }) // [1, 3] (addition of new)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};