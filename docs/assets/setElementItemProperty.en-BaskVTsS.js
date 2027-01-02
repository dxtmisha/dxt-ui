import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/setElementItemProperty - Setting properties on an element`}),`
`,c.jsx(t.h1,{id:`setelementitemproperty`,children:c.jsx(t.code,{children:`setElementItemProperty`})}),`
`,c.jsxs(t.p,{children:[`Safely sets a property or merges nested object properties on a DOM element (or object) with built-in `,c.jsx(t.strong,{children:`Prototype Pollution`}),` protection.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — Target DOM element, `,c.jsx(t.code,{children:`window`}),`, or CSS selector.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: PropertyKey | null`}),` — Property name, index, or symbol (`,c.jsx(t.code,{children:`string | number | symbol`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Property value or factory function returning a value.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if the property was successfully set or merged, `,c.jsx(t.code,{children:`false`}),` otherwise.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Prototype Pollution Defense`}),`: Automatically rejects `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, and `,c.jsx(t.code,{children:`prototype`}),` keys on the root level and ignores them during nested object merges.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nested Object Merging`}),`: If both the target property and incoming value are objects (and not arrays), performs a shallow merge of keys instead of replacing the entire object reference.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Factory Functions`}),`: Evaluates dynamic values and nested property factories via `,c.jsx(t.code,{children:`executeFunction`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Reflect.set`}),`: Delegates primitive assignment to `,c.jsx(t.code,{children:`Reflect.set`}),`, returning `,c.jsx(t.code,{children:`false`}),` if assignment fails (e.g. non-writable property).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setElementItemProperty } from '@dxtmisha/functional-basic'

// 1. Setting primitive property
setElementItemProperty('#app', 'title', 'Dashboard')

// 2. Merging nested object properties
const element = document.createElement('div')
setElementItemProperty(element, 'customData', { a: 1 })
setElementItemProperty(element, 'customData', { b: 2 }) // customData is now { a: 1, b: 2 }

// 3. Dynamic getter / factory function
setElementItemProperty(element, 'onclick', () => () => console.log('clicked'))
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};