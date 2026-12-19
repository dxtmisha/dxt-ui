import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/getElementOrWindow - Retrieve Element or Window`}),`
`,c.jsx(n.h1,{id:`getelementorwindow`,children:c.jsx(n.code,{children:`getElementOrWindow`})}),`
`,c.jsxs(n.p,{children:[`This utility is similar to `,c.jsx(n.code,{children:`getElement`}),`, but with one significant difference: if the global `,c.jsx(n.code,{children:`window`}),` object is passed as an argument, the function returns it exactly. `,c.jsx(n.code,{children:`getElement`}),` in the same scenario would return `,c.jsx(n.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(n.p,{children:[`If a string or another element is passed, the function behaves exactly like the standard `,c.jsx(n.code,{children:`getElement`}),` utility.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — A selector to search for, an `,c.jsx(n.code,{children:`Element`}),` node, the `,c.jsx(n.code,{children:`Window`}),` object, or `,c.jsx(n.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`E | undefined`}),` — The located element, the originally passed element, the `,c.jsx(n.code,{children:`window`}),` object (if it was passed), or `,c.jsx(n.code,{children:`undefined`}),` if nothing matched.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getElementOrWindow } from '@dxtmisha/functional-basic'

// Passing Window returns Window (by contrast, getElement would return document.body)
const win = getElementOrWindow(window)

// Normal search by selector
const btn = getElementOrWindow('.submit-btn')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};