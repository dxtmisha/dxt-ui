import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/isElementVisible - Check if element is visible`}),`
`,c.jsx(n.h1,{id:`iselementvisible`,children:c.jsx(n.code,{children:`isElementVisible`})}),`
`,c.jsx(n.p,{children:`Checks if an element is visible (not hidden by CSS and is in the DOM).
An element can be off-screen and still be considered visible.`}),`
`,c.jsxs(n.p,{children:[`When supported by the browser, the function uses native `,c.jsx(n.code,{children:`checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })`}),`. Otherwise, the fallback evaluates the target's computed `,c.jsx(n.code,{children:`display`}),`, `,c.jsx(n.code,{children:`visibility`}),`, and `,c.jsx(n.code,{children:`opacity`}),`, checks its layout dimensions when available, and rejects `,c.jsx(n.code,{children:`opacity: 0`}),` on ordinary ancestors reached through `,c.jsx(n.code,{children:`parentElement`}),`. A positive ancestor opacity such as `,c.jsx(n.code,{children:`0.5`}),` remains visible. A child's `,c.jsx(n.code,{children:`visibility: visible`}),` can override an ancestor's `,c.jsx(n.code,{children:`visibility: hidden`}),`; ancestor visibility is not rejected unconditionally.`]}),`
`,c.jsxs(n.p,{children:[`The fallback's ancestor traversal follows `,c.jsx(n.code,{children:`parentElement`}),`. Slot assignment and shadow-host traversal remain part of the browser's native visibility check. Outside a DOM runtime, or for a missing or disconnected target, the result is `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementSelectors?: ElementOrString<E> | null`}),` — a selector, Element, Window (resolved to `,c.jsx(n.code,{children:`document.body`}),`), or null.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if the element is visible, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isElementVisible } from '@dxtmisha/functional-basic'

const div = document.createElement('div')
document.body.appendChild(div)
console.log(isElementVisible(div)) // true

div.style.display = 'none'
console.log(isElementVisible(div)) // false
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};