import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isSelected - Check if a value is selected`}),`
`,c.jsx(t.h1,{id:`isselected`,children:c.jsx(t.code,{children:`isSelected`})}),`
`,c.jsx(t.p,{children:`Checks whether a given value is selected by comparing it against a single target value or an array of selected items. Supports intelligent numeric comparison for numbers and numeric strings:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Null / Undefined Guard:`}),` If `,c.jsx(t.code,{children:`value`}),` is `,c.jsx(t.code,{children:`null`}),` or `,c.jsx(t.code,{children:`undefined`}),` (checked via `,c.jsx(t.code,{children:`isNull(value)`}),`), the function immediately returns `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Array Comparison:`}),` If `,c.jsx(t.code,{children:`selected`}),` is an array `,c.jsx(t.code,{children:`[]`}),`, the function checks direct inclusion via `,c.jsx(t.code,{children:`.includes(value)`}),` and, for numeric values (`,c.jsx(t.code,{children:`isNumber(value)`}),`), checks numeric equivalence against numeric elements in the array via `,c.jsx(t.code,{children:`toNumber()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Numeric Comparison:`}),` If both `,c.jsx(t.code,{children:`value`}),` and `,c.jsx(t.code,{children:`selected`}),` are numeric (`,c.jsx(t.code,{children:`isNumber(value) && isNumber(selected)`}),`), they are converted via `,c.jsx(t.code,{children:`toNumber()`}),` and compared numerically (e.g., `,c.jsx(t.code,{children:`'5'`}),` matches `,c.jsx(t.code,{children:`5`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Strict Equality:`}),` In all other cases, the function compares `,c.jsx(t.code,{children:`value === selected`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T`}),` — The input value to check.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selected?: unknown`}),` — The target value or array of selected values.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if `,c.jsx(t.code,{children:`value`}),` matches `,c.jsx(t.code,{children:`selected`}),`, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isSelected } from '@dxtmisha/functional-basic'

// Single value comparisons
console.log(isSelected('apple', 'apple')) // true
console.log(isSelected('apple', 'banana')) // false

// Comparing against an array
console.log(isSelected(2, [1, 2, 3])) // true
console.log(isSelected('5', [1, 2, 5])) // true
console.log(isSelected('dog', ['cat', 'mouse'])) // false

// Intelligent numeric comparison (string vs number)
console.log(isSelected('5', 5)) // true

// Null / undefined check
console.log(isSelected(null, 1)) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};