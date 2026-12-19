import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Objects/replaceRecursive - Recursive merge of objects or arrays`}),`
`,c.jsx(n.h1,{id:`replacerecursive`,children:c.jsx(n.code,{children:`replaceRecursive`})}),`
`,c.jsxs(n.p,{children:[`Performs a deep (recursive) merge of the target object with data from a replacement object or array. When `,c.jsx(n.code,{children:`isMerge`}),` is enabled (`,c.jsx(n.code,{children:`true`}),` by default), arrays at matching keys are concatenated with duplicates removed via `,c.jsx(n.code,{children:`uniqueArray`}),`; otherwise, arrays from `,c.jsx(n.code,{children:`replacement`}),` overwrite the target arrays.`]}),`
`,c.jsxs(n.p,{children:[`Includes built-in `,c.jsx(n.strong,{children:`Prototype Pollution`}),` protection via `,c.jsx(n.code,{children:`forOwn`}),` (`,c.jsx(n.code,{children:`isPrototypeKey`}),`), automatically skipping dangerous keys (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`) during traversal.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Warning:`}),` This function is intended exclusively for processing plain JSON-like objects and arrays (such as data received via API or configurations); built-in class instances (`,c.jsx(n.code,{children:`Date`}),`, `,c.jsx(n.code,{children:`RegExp`}),`, `,c.jsx(n.code,{children:`Map`}),`, `,c.jsx(n.code,{children:`Set`}),`) and functions are not supported.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`target?: ObjectItem<I> | null`}),` — The target object whose elements will be replaced or merged.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replacement?: ObjectOrArray<I> | readonly I[] | null`}),` — Object or array (including `,c.jsx(n.code,{children:`readonly`}),` collections) from which elements will be extracted for replacement.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isMerge?: boolean = true`}),` — Flag to merge arrays without duplicates (defaults to `,c.jsx(n.code,{children:`true`}),`). If `,c.jsx(n.code,{children:`false`}),`, arrays from `,c.jsx(n.code,{children:`replacement`}),` overwrite the original ones.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disableCopy?: boolean = false`}),` — Disables deep cloning of `,c.jsx(n.code,{children:`target`}),` (used internally during recursion to avoid repeated cloning, or externally when mutating a local accumulator in place).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<I = unknown>`}),` — Value type of elements.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`ObjectItem<I>`}),` — A new merged object without mutating `,c.jsx(n.code,{children:`target`}),` (or the updated `,c.jsx(n.code,{children:`target`}),` reference if `,c.jsx(n.code,{children:`disableCopy`}),` is `,c.jsx(n.code,{children:`true`}),`). If `,c.jsx(n.code,{children:`target`}),` is not an object, returns a copy of `,c.jsx(n.code,{children:`replacement`}),` (if it is an object) or `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { replaceRecursive } from '@dxtmisha/functional-basic'

const target = { a: [1, 2], b: { x: 1 } }
const source = { a: [2, 3], b: { y: 2 } }

console.log(replaceRecursive(target, source))
// { a: [1, 2, 3], b: { x: 1, y: 2 } }

console.log(replaceRecursive(target, source, false))
// { a: [2, 3], b: { x: 1, y: 2 } }

// In-place merge into a local accumulator without cloning target
const accumulator: Record<string, unknown> = { count: 1 }
replaceRecursive(accumulator, { active: true }, true, true)
// accumulator -> { count: 1, active: true }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};