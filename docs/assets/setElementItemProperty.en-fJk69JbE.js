import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/setElementItemProperty - Setting properties on an element`}),`
`,c.jsx(n.h1,{id:`setelementitemproperty`,children:c.jsx(n.code,{children:`setElementItemProperty`})}),`
`,c.jsxs(n.p,{children:[`Safely sets a property or merges nested object properties on a DOM element (or object) with built-in `,c.jsx(n.strong,{children:`Prototype Pollution`}),` protection.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — Target DOM element, `,c.jsx(n.code,{children:`window`}),`, or CSS selector.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: PropertyKey | null`}),` — Property name, index, or symbol (`,c.jsx(n.code,{children:`string | number | symbol`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Property value or factory function returning a value.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if the property was successfully set or merged, `,c.jsx(n.code,{children:`false`}),` otherwise.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prototype Pollution Defense`}),`: Automatically rejects `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, and `,c.jsx(n.code,{children:`prototype`}),` keys on the root level and ignores them during nested object merges.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nested Object Merging`}),`: If both the target property and incoming value are objects (and not arrays), performs a shallow merge of keys instead of replacing the entire object reference.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Factory Functions`}),`: Evaluates dynamic values and nested property factories via `,c.jsx(n.code,{children:`executeFunction`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Reflect.set`}),`: Delegates primitive assignment to `,c.jsx(n.code,{children:`Reflect.set`}),`, returning `,c.jsx(n.code,{children:`false`}),` if assignment fails (e.g. non-writable property).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setElementItemProperty } from '@dxtmisha/functional-basic'

// 1. Setting primitive property
setElementItemProperty('#app', 'title', 'Dashboard')

// 2. Merging nested object properties
const element = document.createElement('div')
setElementItemProperty(element, 'customData', { a: 1 })
setElementItemProperty(element, 'customData', { b: 2 }) // customData is now { a: 1, b: 2 }

// 3. Dynamic getter / factory function
setElementItemProperty(element, 'onclick', () => () => console.log('clicked'))
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};