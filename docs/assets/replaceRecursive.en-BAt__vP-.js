import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Objects/replaceRecursive - Recursive merge of objects or arrays`}),`
`,c.jsx(t.h1,{id:`replacerecursive`,children:c.jsx(t.code,{children:`replaceRecursive`})}),`
`,c.jsxs(t.p,{children:[`Performs a deep (recursive) merge of the target object with data from a replacement object or array. When `,c.jsx(t.code,{children:`isMerge`}),` is enabled (`,c.jsx(t.code,{children:`true`}),` by default), arrays at matching keys are concatenated with duplicates removed via `,c.jsx(t.code,{children:`uniqueArray`}),`; otherwise, arrays from `,c.jsx(t.code,{children:`replacement`}),` overwrite the target arrays.`]}),`
`,c.jsxs(t.p,{children:[`Includes built-in `,c.jsx(t.strong,{children:`Prototype Pollution`}),` protection via `,c.jsx(t.code,{children:`forOwn`}),` (`,c.jsx(t.code,{children:`isPrototypeKey`}),`), automatically skipping dangerous keys (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`) during traversal.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Warning:`}),` This function is intended exclusively for processing plain JSON-like objects and arrays (such as data received via API or configurations); built-in class instances (`,c.jsx(t.code,{children:`Date`}),`, `,c.jsx(t.code,{children:`RegExp`}),`, `,c.jsx(t.code,{children:`Map`}),`, `,c.jsx(t.code,{children:`Set`}),`) and functions are not supported.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`target?: ObjectItem<I> | null`}),` — The target object whose elements will be replaced or merged.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replacement?: ObjectOrArray<I> | readonly I[] | null`}),` — Object or array (including `,c.jsx(t.code,{children:`readonly`}),` collections) from which elements will be extracted for replacement.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isMerge?: boolean = true`}),` — Flag to merge arrays without duplicates (defaults to `,c.jsx(t.code,{children:`true`}),`). If `,c.jsx(t.code,{children:`false`}),`, arrays from `,c.jsx(t.code,{children:`replacement`}),` overwrite the original ones.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disableCopy?: boolean = false`}),` — Disables deep cloning of `,c.jsx(t.code,{children:`target`}),` (used internally during recursion to avoid repeated cloning, or externally when mutating a local accumulator in place).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<I = unknown>`}),` — Value type of elements.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`ObjectItem<I>`}),` — A new merged object without mutating `,c.jsx(t.code,{children:`target`}),` (or the updated `,c.jsx(t.code,{children:`target`}),` reference if `,c.jsx(t.code,{children:`disableCopy`}),` is `,c.jsx(t.code,{children:`true`}),`). If `,c.jsx(t.code,{children:`target`}),` is not an object, returns a copy of `,c.jsx(t.code,{children:`replacement`}),` (if it is an object) or `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { replaceRecursive } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};