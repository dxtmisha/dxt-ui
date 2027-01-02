import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/getElement - Retrieve an HTML Element`}),`
`,c.jsx(t.h1,{id:`getelement`,children:c.jsx(t.code,{children:`getElement`})}),`
`,c.jsxs(t.p,{children:[`Returns an `,c.jsx(t.code,{children:`Element`}),` (HTML node) from the document. The utility accepts a CSS selector string, a `,c.jsx(t.code,{children:`Window`}),` object, or an existing `,c.jsx(t.code,{children:`Element`}),`, and returns the corresponding DOM node if executed in a browser environment.`]}),`
`,c.jsx(t.h3,{id:`ssr-behavior-and-edge-cases`,children:`SSR Behavior and Edge Cases:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`String Selectors in SSR`}),`: In non-DOM environments (Node.js / Nitro SSR), querying the document is unavailable, so the function safely returns `,c.jsx(t.code,{children:`undefined`}),` for any selector string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Existing Elements (Unwrapper)`}),`: When an already instantiated `,c.jsx(t.code,{children:`Element`}),` object is provided (HTML, SVG, virtual node, or test mock), the function returns it as-is without modification, acting as a transparent pass-through unwrapper.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`Window`}),` Object`]}),`: When `,c.jsx(t.code,{children:`Window`}),` is passed in a browser environment, it resolves to `,c.jsx(t.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`null`}),` and `,c.jsx(t.code,{children:`undefined`}),` Values`]}),`: Passing `,c.jsx(t.code,{children:`null`}),` or `,c.jsx(t.code,{children:`undefined`}),` returns `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — A CSS selector (e.g., `,c.jsx(t.code,{children:`'.btn'`}),`), the `,c.jsx(t.code,{children:`Window`}),` object, or an existing `,c.jsx(t.code,{children:`Element`}),` node (HTML, SVG).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`R | undefined`}),` — The found or provided DOM node, or `,c.jsx(t.code,{children:`document.body`}),` if `,c.jsx(t.code,{children:`Window`}),` was passed. Returns `,c.jsx(t.code,{children:`undefined`}),` if the element is not found or the DOM is unavailable.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getElement } from '@dxtmisha/functional-basic'

// Search by selector
const btn = getElement('.submit-btn')

// Passing an existing element (returns the element as-is in both DOM and SSR)
const sameBtn = getElement(btn)

// Passing Window in a browser returns document.body
const body = getElement(window)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};