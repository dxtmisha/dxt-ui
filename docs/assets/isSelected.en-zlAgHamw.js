import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isSelected - Check if a value is selected`}),`
`,c.jsx(n.h1,{id:`isselected`,children:c.jsx(n.code,{children:`isSelected`})}),`
`,c.jsx(n.p,{children:`Checks whether a given value is selected by comparing it against a single target value or an array of selected items. Supports intelligent numeric comparison for numbers and numeric strings:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Null / Undefined Guard:`}),` If `,c.jsx(n.code,{children:`value`}),` is `,c.jsx(n.code,{children:`null`}),` or `,c.jsx(n.code,{children:`undefined`}),` (checked via `,c.jsx(n.code,{children:`isNull(value)`}),`), the function immediately returns `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Array Comparison:`}),` If `,c.jsx(n.code,{children:`selected`}),` is an array `,c.jsx(n.code,{children:`[]`}),`, the function checks direct inclusion via `,c.jsx(n.code,{children:`.includes(value)`}),` and, for numeric values (`,c.jsx(n.code,{children:`isNumber(value)`}),`), checks numeric equivalence against numeric elements in the array via `,c.jsx(n.code,{children:`toNumber()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Numeric Comparison:`}),` If both `,c.jsx(n.code,{children:`value`}),` and `,c.jsx(n.code,{children:`selected`}),` are numeric (`,c.jsx(n.code,{children:`isNumber(value) && isNumber(selected)`}),`), they are converted via `,c.jsx(n.code,{children:`toNumber()`}),` and compared numerically (e.g., `,c.jsx(n.code,{children:`'5'`}),` matches `,c.jsx(n.code,{children:`5`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Strict Equality:`}),` In all other cases, the function compares `,c.jsx(n.code,{children:`value === selected`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T`}),` — The input value to check.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selected?: unknown`}),` — The target value or array of selected values.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if `,c.jsx(n.code,{children:`value`}),` matches `,c.jsx(n.code,{children:`selected`}),`, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isSelected } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};