import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Objects/splice - Copying and merging properties into an object`}),`
`,c.jsx(t.h1,{id:`splice`,children:c.jsx(t.code,{children:`splice`})}),`
`,c.jsxs(t.p,{children:[`Copies and recursively merges own enumerable properties from a replacement object into a target object. Supports replacing a specific entry matched by property key or element value (`,c.jsx(t.code,{children:`indexStart`}),`) in place, preserving surrounding key order and cascade priority (properties before `,c.jsx(t.code,{children:`indexStart`}),` are overridden by `,c.jsx(t.code,{children:`replacement`}),`, while properties after `,c.jsx(t.code,{children:`indexStart`}),` recursively override `,c.jsx(t.code,{children:`replacement`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Includes built-in `,c.jsx(t.strong,{children:`Prototype Pollution`}),` protection via `,c.jsx(t.code,{children:`forOwn`}),` (`,c.jsx(t.code,{children:`isPrototypeKey`}),`), automatically filtering out dangerous keys (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`).`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Warning:`}),` This method is intended exclusively for processing plain JSON-like objects (such as data received via API or configurations); built-in class instances (`,c.jsx(t.code,{children:`Date`}),`, `,c.jsx(t.code,{children:`RegExp`}),`, `,c.jsx(t.code,{children:`Map`}),`, `,c.jsx(t.code,{children:`Set`}),`) and functions are not supported.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`array?: ObjectItem<I> | null`}),` — The target object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replacement?: ObjectItem<I> | I | null`}),` — The source object containing replacement properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`indexStart?: string | null`}),` — Property key or value at which to inject the replacement in place.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<I = unknown>`}),` — Value type of elements.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Returns:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ObjectItem<I>`}),` — A new deeply merged object with the changes applied, without mutating input objects.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { splice } from '@dxtmisha/functional-basic'

const target = { first: 1, middle: 2, last: 3 }
const replacement = { middleNew: 20 }

// Simple merge without indexStart
console.log(splice(target, replacement))
// { first: 1, middle: 2, last: 3, middleNew: 20 }

// In-place replacement at indexStart matching key 'middle'
console.log(splice(target, replacement, 'middle'))
// { first: 1, middleNew: 20, last: 3 }

// Cascade priority: properties declared after indexStart override replacement values
const base = {
  theme: 'light',
  anchor: '{link}',
  size: '14px' // Declared after anchor: higher cascade priority
}
const injected = {
  theme: 'dark', // Overrides base.theme (before anchor)
  color: 'blue',
  size: '12px' // Overridden by base.size (after anchor)
}

console.log(splice(base, injected, 'anchor'))
// { theme: 'dark', color: 'blue', size: '14px' }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};