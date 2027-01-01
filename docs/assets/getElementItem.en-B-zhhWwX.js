import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/getElementItem - Retrieve element property value`}),`
`,c.jsx(t.h1,{id:`getelementitem`,children:c.jsx(t.code,{children:`getElementItem`})}),`
`,c.jsxs(t.p,{children:[`Returns the value of a specific property from a DOM element, including SVG elements (e.g., `,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`className`}),`, or a custom property). If `,c.jsx(t.code,{children:`window`}),` is passed, the utility resolves it to `,c.jsx(t.code,{children:`document.body`}),` in DOM runtime via `,c.jsx(t.code,{children:`getElement`}),`. If the element is not found or the property value is `,c.jsx(t.code,{children:`null`}),` or `,c.jsx(t.code,{children:`undefined`}),`, it returns `,c.jsx(t.code,{children:`defaultValue`}),` (which defaults to `,c.jsx(t.code,{children:`undefined`}),`). Values `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, and `,c.jsx(t.code,{children:`''`}),` are preserved.`]}),`
`,c.jsxs(t.p,{children:[`Omitting the property key or passing `,c.jsx(t.code,{children:`null`}),` returns the fallback. Invalid CSS selectors still propagate the native selector error.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — A selector string, an existing DOM element, `,c.jsx(t.code,{children:`window`}),` (resolves to `,c.jsx(t.code,{children:`document.body`}),`), or `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`property?: K | string | number | null`}),` — The property name or index (key) of the element whose value is required, or `,c.jsx(t.code,{children:`null`}),` to return the fallback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: D`}),` — A fallback value returned if the property is not found.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`ElementResolved<E>[K] | D`}),` — The value of the requested property or the `,c.jsx(t.code,{children:`defaultValue`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getElementItem } from '@dxtmisha/functional-basic'

const input = document.createElement('input')
input.type = 'text'
input.id = 'my-input'

// Getting the ID
const elementId = getElementItem(input, 'id')
console.log(elementId) // 'my-input'

// If the property is missing and we provide a fallback
const testValue = getElementItem('.non-existent', 'id', 'fallback-id')
console.log(testValue) // 'fallback-id'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};