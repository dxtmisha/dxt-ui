import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/isRtl - Check if direction is RTL`}),`
`,c.jsx(t.h1,{id:`isrtl`,children:c.jsx(t.code,{children:`isRtl`})}),`
`,c.jsxs(t.p,{children:[`Checks whether the specified element or the document uses right-to-left (`,c.jsx(t.code,{children:`rtl`}),`) text direction.`]}),`
`,c.jsxs(t.p,{children:[`When an element is resolved, the function checks the nearest ancestor (or the element itself) with a `,c.jsx(t.code,{children:`dir`}),` attribute via `,c.jsx(t.code,{children:`closest('[dir]')`}),`. If `,c.jsx(t.code,{children:`dir`}),` is explicitly `,c.jsx(t.code,{children:`'rtl'`}),` or `,c.jsx(t.code,{children:`'ltr'`}),`, that value determines the result (case-insensitively). Otherwise, it falls back to `,c.jsx(t.code,{children:`getComputedStyle(element).direction === 'rtl'`}),`.`]}),`
`,c.jsxs(t.p,{children:[`When no target element is provided or found, the function checks `,c.jsx(t.code,{children:`document.documentElement?.dir`}),` and `,c.jsx(t.code,{children:`document.dir`}),`. Outside a DOM runtime (SSR), it always returns `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementSelectors?: ElementOrString<E> | null`}),` — a selector, Element, Window (resolved to `,c.jsx(t.code,{children:`document.body`}),`), or null.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if RTL direction is active, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isRtl } from '@dxtmisha/functional-basic'

const container = document.createElement('div')
container.setAttribute('dir', 'rtl')
document.body.appendChild(container)

console.log(isRtl(container)) // true
console.log(isRtl()) // false (unless document/html has dir="rtl")
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};