import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/getElementOrWindow - Retrieve Element or Window`}),`
`,c.jsx(t.h1,{id:`getelementorwindow`,children:c.jsx(t.code,{children:`getElementOrWindow`})}),`
`,c.jsxs(t.p,{children:[`This utility is similar to `,c.jsx(t.code,{children:`getElement`}),`, but with one significant difference: if the global `,c.jsx(t.code,{children:`window`}),` object is passed as an argument, the function returns it exactly. `,c.jsx(t.code,{children:`getElement`}),` in the same scenario would return `,c.jsx(t.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(t.p,{children:[`If a string or another element is passed, the function behaves exactly like the standard `,c.jsx(t.code,{children:`getElement`}),` utility.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — A selector to search for, an `,c.jsx(t.code,{children:`Element`}),` node, the `,c.jsx(t.code,{children:`Window`}),` object, or `,c.jsx(t.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`E | undefined`}),` — The located element, the originally passed element, the `,c.jsx(t.code,{children:`window`}),` object (if it was passed), or `,c.jsx(t.code,{children:`undefined`}),` if nothing matched.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getElementOrWindow } from '@dxtmisha/functional-basic'

// Passing Window returns Window (by contrast, getElement would return document.body)
const win = getElementOrWindow(window)

// Normal search by selector
const btn = getElementOrWindow('.submit-btn')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};