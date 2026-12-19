import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/getElementItem - Retrieve element property value`}),`
`,c.jsx(n.h1,{id:`getelementitem`,children:c.jsx(n.code,{children:`getElementItem`})}),`
`,c.jsxs(n.p,{children:[`Returns the value of a specific property from a DOM element, including SVG elements (e.g., `,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`className`}),`, or a custom property). If `,c.jsx(n.code,{children:`window`}),` is passed, the utility resolves it to `,c.jsx(n.code,{children:`document.body`}),` in DOM runtime via `,c.jsx(n.code,{children:`getElement`}),`. If the element is not found or the property value is `,c.jsx(n.code,{children:`null`}),` or `,c.jsx(n.code,{children:`undefined`}),`, it returns `,c.jsx(n.code,{children:`defaultValue`}),` (which defaults to `,c.jsx(n.code,{children:`undefined`}),`). Values `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, and `,c.jsx(n.code,{children:`''`}),` are preserved.`]}),`
`,c.jsxs(n.p,{children:[`Omitting the property key or passing `,c.jsx(n.code,{children:`null`}),` returns the fallback. Invalid CSS selectors still propagate the native selector error.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — A selector string, an existing DOM element, `,c.jsx(n.code,{children:`window`}),` (resolves to `,c.jsx(n.code,{children:`document.body`}),`), or `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`property?: K | string | number | null`}),` — The property name or index (key) of the element whose value is required, or `,c.jsx(n.code,{children:`null`}),` to return the fallback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: D`}),` — A fallback value returned if the property is not found.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`ElementResolved<E>[K] | D`}),` — The value of the requested property or the `,c.jsx(n.code,{children:`defaultValue`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getElementItem } from '@dxtmisha/functional-basic'

const input = document.createElement('input')
input.type = 'text'
input.id = 'my-input'

// Getting the ID
const elementId = getElementItem(input, 'id')
console.log(elementId) // 'my-input'

// If the property is missing and we provide a fallback
const testValue = getElementItem('.non-existent', 'id', 'fallback-id')
console.log(testValue) // 'fallback-id'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};