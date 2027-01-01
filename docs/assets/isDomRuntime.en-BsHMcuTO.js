import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/isDomRuntime - Check for browser runtime`}),`
`,l.jsx(t.h1,{id:`isdomruntime`,children:l.jsx(t.code,{children:`isDomRuntime`})}),`
`,l.jsxs(t.p,{children:[`A fast and reliable isomorphic runtime guard that determines whether code is currently executing in an active browser DOM environment where both `,l.jsx(t.code,{children:`window`}),` and `,l.jsx(t.code,{children:`document`}),` are available.`]}),`
`,l.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Dual-Verification Guard`}),` — Validates both `,l.jsx(t.code,{children:`typeof window !== 'undefined'`}),` and `,l.jsx(t.code,{children:`Boolean(window.document)`}),`, preventing false positives in environments where a partial global `,l.jsx(t.code,{children:`window`}),` object is defined without an actual DOM.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`SSR & SSG Safety`}),` — Protects against runtime crashes during Server-Side Rendering (Nuxt, Next.js, Nitro, Node.js) and static site generation by guarding DOM-dependent APIs like `,l.jsx(t.code,{children:`document.querySelector`}),`, `,l.jsx(t.code,{children:`window.localStorage`}),`, `,l.jsx(t.code,{children:`IntersectionObserver`}),`, and event listeners.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Fast-Path $O(1)$ Evaluation`}),` — Executes in negligible CPU cycles without memory allocation or prototype traversal, making it safe for high-frequency calls in lifecycle hooks and state guards.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Web Worker & Edge Worker Resilience`}),` — Correctly returns `,l.jsx(t.code,{children:`false`}),` in Web Workers, Service Workers, and Cloudflare Edge Workers where `,l.jsx(t.code,{children:`self`}),` is defined but DOM tree operations are unavailable.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Pure & Side-Effect-Free`}),` — Pure inspection utility that never mutates global state or creates memory retention.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Parameters:`}),`
This function does not accept any parameters.`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`boolean`}),` — Returns `,l.jsx(t.code,{children:`true`}),` if executing within a DOM-enabled browser environment; otherwise `,l.jsx(t.code,{children:`false`}),` (in Node.js, SSR, or Web Workers).`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};