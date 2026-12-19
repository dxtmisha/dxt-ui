import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/isDomRuntime - Check for browser runtime`}),`
`,l.jsx(n.h1,{id:`isdomruntime`,children:l.jsx(n.code,{children:`isDomRuntime`})}),`
`,l.jsxs(n.p,{children:[`A fast and reliable isomorphic runtime guard that determines whether code is currently executing in an active browser DOM environment where both `,l.jsx(n.code,{children:`window`}),` and `,l.jsx(n.code,{children:`document`}),` are available.`]}),`
`,l.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Dual-Verification Guard`}),` — Validates both `,l.jsx(n.code,{children:`typeof window !== 'undefined'`}),` and `,l.jsx(n.code,{children:`Boolean(window.document)`}),`, preventing false positives in environments where a partial global `,l.jsx(n.code,{children:`window`}),` object is defined without an actual DOM.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`SSR & SSG Safety`}),` — Protects against runtime crashes during Server-Side Rendering (Nuxt, Next.js, Nitro, Node.js) and static site generation by guarding DOM-dependent APIs like `,l.jsx(n.code,{children:`document.querySelector`}),`, `,l.jsx(n.code,{children:`window.localStorage`}),`, `,l.jsx(n.code,{children:`IntersectionObserver`}),`, and event listeners.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Fast-Path $O(1)$ Evaluation`}),` — Executes in negligible CPU cycles without memory allocation or prototype traversal, making it safe for high-frequency calls in lifecycle hooks and state guards.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Web Worker & Edge Worker Resilience`}),` — Correctly returns `,l.jsx(n.code,{children:`false`}),` in Web Workers, Service Workers, and Cloudflare Edge Workers where `,l.jsx(n.code,{children:`self`}),` is defined but DOM tree operations are unavailable.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Pure & Side-Effect-Free`}),` — Pure inspection utility that never mutates global state or creates memory retention.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Parameters:`}),`
This function does not accept any parameters.`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`boolean`}),` — Returns `,l.jsx(n.code,{children:`true`}),` if executing within a DOM-enabled browser environment; otherwise `,l.jsx(n.code,{children:`false`}),` (in Node.js, SSR, or Web Workers).`]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { isDomRuntime } from '@dxtmisha/functional-basic'

// 1. Guarding DOM manipulation and browser APIs
if (isDomRuntime()) {
document.body.classList.add('hydrated')
window.scrollTo({ top: 0, behavior: 'smooth' })
} else {
// Safe fallback for SSR rendering
console.log('Executing in Server-Side Rendering (SSR) context')
}

// 2. Safe client-side storage access
function getStoredTheme(): string {
if (isDomRuntime()) {
  return window.localStorage.getItem('theme') ?? 'light'
}
return 'light'
}

// 3. Conditional event listener attachment
export function setupWindowResize(handler: () => void): () => void {
if (isDomRuntime()) {
  window.addEventListener('resize', handler)
  return () => window.removeEventListener('resize', handler)
}
return () => {}
}
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};