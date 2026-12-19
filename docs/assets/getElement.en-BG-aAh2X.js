import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/getElement - Retrieve an HTML Element`}),`
`,c.jsx(n.h1,{id:`getelement`,children:c.jsx(n.code,{children:`getElement`})}),`
`,c.jsxs(n.p,{children:[`Returns an `,c.jsx(n.code,{children:`Element`}),` (HTML node) from the document. The utility accepts a CSS selector string, a `,c.jsx(n.code,{children:`Window`}),` object, or an existing `,c.jsx(n.code,{children:`Element`}),`, and returns the corresponding DOM node if executed in a browser environment.`]}),`
`,c.jsx(n.h3,{id:`ssr-behavior-and-edge-cases`,children:`SSR Behavior and Edge Cases:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`String Selectors in SSR`}),`: In non-DOM environments (Node.js / Nitro SSR), querying the document is unavailable, so the function safely returns `,c.jsx(n.code,{children:`undefined`}),` for any selector string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Existing Elements (Unwrapper)`}),`: When an already instantiated `,c.jsx(n.code,{children:`Element`}),` object is provided (HTML, SVG, virtual node, or test mock), the function returns it as-is without modification, acting as a transparent pass-through unwrapper.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`Window`}),` Object`]}),`: When `,c.jsx(n.code,{children:`Window`}),` is passed in a browser environment, it resolves to `,c.jsx(n.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`null`}),` and `,c.jsx(n.code,{children:`undefined`}),` Values`]}),`: Passing `,c.jsx(n.code,{children:`null`}),` or `,c.jsx(n.code,{children:`undefined`}),` returns `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — A CSS selector (e.g., `,c.jsx(n.code,{children:`'.btn'`}),`), the `,c.jsx(n.code,{children:`Window`}),` object, or an existing `,c.jsx(n.code,{children:`Element`}),` node (HTML, SVG).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`R | undefined`}),` — The found or provided DOM node, or `,c.jsx(n.code,{children:`document.body`}),` if `,c.jsx(n.code,{children:`Window`}),` was passed. Returns `,c.jsx(n.code,{children:`undefined`}),` if the element is not found or the DOM is unavailable.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getElement } from '@dxtmisha/functional-basic'

// Search by selector
const btn = getElement('.submit-btn')

// Passing an existing element (returns the element as-is in both DOM and SSR)
const sameBtn = getElement(btn)

// Passing Window in a browser returns document.body
const body = getElement(window)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};