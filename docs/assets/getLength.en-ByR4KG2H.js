import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Arrays & Collections/getLength - Length or size of a value`}),`
`,c.jsx(n.h1,{id:`getlength`,children:c.jsx(n.code,{children:`getLength`})}),`
`,c.jsxs(n.p,{children:[`Returns the length or size of various data types including Arrays, Objects, Maps, Sets, and Strings. If the value is null, undefined, or an unsupported type (such as number or boolean), it returns `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Strings use native JavaScript UTF-16 length, so `,c.jsx(n.code,{children:`getLength('🚀')`}),` is `,c.jsx(n.code,{children:`2`}),`. Arrays use their length, Map/Set use their size, and objects count own enumerable string keys via `,c.jsx(n.code,{children:`Object.keys`}),`; inherited, non-enumerable, and symbol keys are excluded. Omitting the value returns `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — The input value to measure; omitted or nullish values return `,c.jsx(n.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`number`}),` — The length or size of the value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getLength } from '@dxtmisha/functional-basic'

console.log(getLength('hello')) // 5
console.log(getLength([1, 2, 3])) // 3
console.log(getLength({ a: 1, b: 2 })) // 2

const map = new Map([['key', 'value']])
console.log(getLength(map)) // 1

const set = new Set([1, 2, 2])
console.log(getLength(set)) // 2

console.log(getLength(null)) // 0
console.log(getLength(123)) // 0
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};