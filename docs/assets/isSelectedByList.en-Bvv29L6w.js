import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isSelectedByList - Check selection across a list`}),`
`,c.jsx(n.h1,{id:`isselectedbylist`,children:c.jsx(n.code,{children:`isSelectedByList`})}),`
`,c.jsxs(n.p,{children:[`Extends the `,c.jsx(n.code,{children:`isSelected`}),` check to an entire list of values. It verifies whether `,c.jsx(n.strong,{children:`all elements`}),` in `,c.jsx(n.code,{children:`values`}),` match the selection criteria `,c.jsx(n.code,{children:`selected`}),`.`]}),`
`,c.jsxs(n.p,{children:[`If `,c.jsx(n.code,{children:`values`}),` is a single item rather than an array, the function delegates directly to `,c.jsx(n.code,{children:`isSelected(values, selected)`}),`. If `,c.jsx(n.code,{children:`values`}),` is an array, it uses `,c.jsx(n.code,{children:`.every()`}),` to ensure that every element satisfies `,c.jsx(n.code,{children:`isSelected(item, selected)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`values?: T | T[] | null`}),` — A single value or an array of values to check.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selected?: unknown`}),` — The target value or array of selected values for comparison.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if all provided values in `,c.jsx(n.code,{children:`values`}),` are selected, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isSelectedByList } from '@dxtmisha/functional-basic'

// Validating a list against a single target value
console.log(isSelectedByList(['apple', 'apple'], 'apple')) // true

// Validating that every item in values is present in the selected array
console.log(isSelectedByList(['apple', 'cherry'], ['banana', 'apple', 'cherry'])) // true

// Returns false because 'date' is not in the selected array
console.log(isSelectedByList(['apple', 'date'], ['banana', 'apple', 'cherry'])) // false

// Single value behaves identically to isSelected
console.log(isSelectedByList('apple', 'apple')) // true
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};