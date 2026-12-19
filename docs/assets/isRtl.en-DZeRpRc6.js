import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/isRtl - Check if direction is RTL`}),`
`,c.jsx(n.h1,{id:`isrtl`,children:c.jsx(n.code,{children:`isRtl`})}),`
`,c.jsxs(n.p,{children:[`Checks whether the specified element or the document uses right-to-left (`,c.jsx(n.code,{children:`rtl`}),`) text direction.`]}),`
`,c.jsxs(n.p,{children:[`When an element is resolved, the function checks the nearest ancestor (or the element itself) with a `,c.jsx(n.code,{children:`dir`}),` attribute via `,c.jsx(n.code,{children:`closest('[dir]')`}),`. If `,c.jsx(n.code,{children:`dir`}),` is explicitly `,c.jsx(n.code,{children:`'rtl'`}),` or `,c.jsx(n.code,{children:`'ltr'`}),`, that value determines the result (case-insensitively). Otherwise, it falls back to `,c.jsx(n.code,{children:`getComputedStyle(element).direction === 'rtl'`}),`.`]}),`
`,c.jsxs(n.p,{children:[`When no target element is provided or found, the function checks `,c.jsx(n.code,{children:`document.documentElement?.dir`}),` and `,c.jsx(n.code,{children:`document.dir`}),`. Outside a DOM runtime (SSR), it always returns `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementSelectors?: ElementOrString<E> | null`}),` — a selector, Element, Window (resolved to `,c.jsx(n.code,{children:`document.body`}),`), or null.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if RTL direction is active, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isRtl } from '@dxtmisha/functional-basic'

const container = document.createElement('div')
container.setAttribute('dir', 'rtl')
document.body.appendChild(container)

console.log(isRtl(container)) // true
console.log(isRtl()) // false (unless document/html has dir="rtl")
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};