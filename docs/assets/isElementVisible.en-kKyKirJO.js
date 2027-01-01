import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/isElementVisible - Check if element is visible`}),`
`,c.jsx(t.h1,{id:`iselementvisible`,children:c.jsx(t.code,{children:`isElementVisible`})}),`
`,c.jsx(t.p,{children:`Checks if an element is visible (not hidden by CSS and is in the DOM).
An element can be off-screen and still be considered visible.`}),`
`,c.jsxs(t.p,{children:[`When supported by the browser, the function uses native `,c.jsx(t.code,{children:`checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })`}),`. Otherwise, the fallback evaluates the target's computed `,c.jsx(t.code,{children:`display`}),`, `,c.jsx(t.code,{children:`visibility`}),`, and `,c.jsx(t.code,{children:`opacity`}),`, checks its layout dimensions when available, and rejects `,c.jsx(t.code,{children:`opacity: 0`}),` on ordinary ancestors reached through `,c.jsx(t.code,{children:`parentElement`}),`. A positive ancestor opacity such as `,c.jsx(t.code,{children:`0.5`}),` remains visible. A child's `,c.jsx(t.code,{children:`visibility: visible`}),` can override an ancestor's `,c.jsx(t.code,{children:`visibility: hidden`}),`; ancestor visibility is not rejected unconditionally.`]}),`
`,c.jsxs(t.p,{children:[`The fallback's ancestor traversal follows `,c.jsx(t.code,{children:`parentElement`}),`. Slot assignment and shadow-host traversal remain part of the browser's native visibility check. Outside a DOM runtime, or for a missing or disconnected target, the result is `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementSelectors?: ElementOrString<E> | null`}),` — a selector, Element, Window (resolved to `,c.jsx(t.code,{children:`document.body`}),`), or null.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if the element is visible, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isElementVisible } from '@dxtmisha/functional-basic'

const div = document.createElement('div')
document.body.appendChild(div)
console.log(isElementVisible(div)) // true

div.style.display = 'none'
console.log(isElementVisible(div)) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};