import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isSelectedByList - Check selection across a list`}),`
`,c.jsx(t.h1,{id:`isselectedbylist`,children:c.jsx(t.code,{children:`isSelectedByList`})}),`
`,c.jsxs(t.p,{children:[`Extends the `,c.jsx(t.code,{children:`isSelected`}),` check to an entire list of values. It verifies whether `,c.jsx(t.strong,{children:`all elements`}),` in `,c.jsx(t.code,{children:`values`}),` match the selection criteria `,c.jsx(t.code,{children:`selected`}),`.`]}),`
`,c.jsxs(t.p,{children:[`If `,c.jsx(t.code,{children:`values`}),` is a single item rather than an array, the function delegates directly to `,c.jsx(t.code,{children:`isSelected(values, selected)`}),`. If `,c.jsx(t.code,{children:`values`}),` is an array, it uses `,c.jsx(t.code,{children:`.every()`}),` to ensure that every element satisfies `,c.jsx(t.code,{children:`isSelected(item, selected)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`values?: T | T[] | null`}),` — A single value or an array of values to check.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selected?: unknown`}),` — The target value or array of selected values for comparison.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if all provided values in `,c.jsx(t.code,{children:`values`}),` are selected, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isSelectedByList } from '@dxtmisha/functional-basic'

// Validating a list against a single target value
console.log(isSelectedByList(['apple', 'apple'], 'apple')) // true

// Validating that every item in values is present in the selected array
console.log(isSelectedByList(['apple', 'cherry'], ['banana', 'apple', 'cherry'])) // true

// Returns false because 'date' is not in the selected array
console.log(isSelectedByList(['apple', 'date'], ['banana', 'apple', 'cherry'])) // false

// Single value behaves identically to isSelected
console.log(isSelectedByList('apple', 'apple')) // true
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};