import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Objects/splice - Copying and merging properties into an object`}),`
`,c.jsx(n.h1,{id:`splice`,children:c.jsx(n.code,{children:`splice`})}),`
`,c.jsxs(n.p,{children:[`Copies and recursively merges own enumerable properties from a replacement object into a target object. Supports replacing a specific entry matched by property key or element value (`,c.jsx(n.code,{children:`indexStart`}),`) in place, preserving surrounding key order and cascade priority (properties before `,c.jsx(n.code,{children:`indexStart`}),` are overridden by `,c.jsx(n.code,{children:`replacement`}),`, while properties after `,c.jsx(n.code,{children:`indexStart`}),` recursively override `,c.jsx(n.code,{children:`replacement`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Includes built-in `,c.jsx(n.strong,{children:`Prototype Pollution`}),` protection via `,c.jsx(n.code,{children:`forOwn`}),` (`,c.jsx(n.code,{children:`isPrototypeKey`}),`), automatically filtering out dangerous keys (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`).`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Warning:`}),` This method is intended exclusively for processing plain JSON-like objects (such as data received via API or configurations); built-in class instances (`,c.jsx(n.code,{children:`Date`}),`, `,c.jsx(n.code,{children:`RegExp`}),`, `,c.jsx(n.code,{children:`Map`}),`, `,c.jsx(n.code,{children:`Set`}),`) and functions are not supported.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`array?: ObjectItem<I> | null`}),` — The target object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replacement?: ObjectItem<I> | I | null`}),` — The source object containing replacement properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`indexStart?: string | null`}),` — Property key or value at which to inject the replacement in place.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<I = unknown>`}),` — Value type of elements.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Returns:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ObjectItem<I>`}),` — A new deeply merged object with the changes applied, without mutating input objects.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { splice } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};