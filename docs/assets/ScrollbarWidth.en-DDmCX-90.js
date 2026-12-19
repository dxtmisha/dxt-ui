import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/ScrollbarWidth - Scrollbar Width`}),`
`,c.jsx(n.h1,{id:`scrollbarwidth-class`,children:`ScrollbarWidth Class`}),`
`,c.jsxs(n.p,{children:[`A static class for asynchronously measuring the browser scrollbar width. The result is cached in `,c.jsx(n.code,{children:`DataStorage`}),` and recalculated only once per session.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Caching`}),` — width is measured only once, then read from cache.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Async Measurement`}),` — reads a temporary element's dimensions in `,c.jsx(n.code,{children:`requestAnimationFrame`}),` before painting the frame, then removes the element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Overlay Scroll Detection`}),` — `,c.jsx(n.code,{children:`is()`}),` checks if the scrollbar is "overlay" (width ≤ 8px), typical of macOS and mobile browsers.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`The class is `,c.jsx(n.strong,{children:`static`}),`. Methods can be called directly without creating an object instance.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Features:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Caching`}),` — data is stored in `,c.jsx(n.code,{children:`DataStorage`}),` and not recalculated on subsequent calls.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Persistence`}),` — the value is preserved across page reloads (session storage).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { ScrollbarWidth } from '@dxtmisha/functional-basic'

// Static method call
const width = await ScrollbarWidth.get()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` if the scrollbar is overlay (width ≤ 8px, macOS / mobile).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): Promise<number>`}),` — scrollbar width in pixels. On first call, measures via a temporary DOM element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCalculate(): boolean`}),` — returns a flag indicating if width calculation is currently in progress.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStorage(): DataStorage<number>`}),` — returns the `,c.jsx(n.code,{children:`DataStorage`}),` instance used for caching the scrollbar width.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Concurrent `,c.jsx(n.code,{children:`get()`}),` and `,c.jsx(n.code,{children:`is()`}),` calls share one measurement. Call them after `,c.jsx(n.code,{children:`document.body`}),` is available. Without a DOM, `,c.jsx(n.code,{children:`get()`}),` returns `,c.jsx(n.code,{children:`0`}),` and `,c.jsx(n.code,{children:`is()`}),` returns `,c.jsx(n.code,{children:`true`}),` without accessing storage. `,c.jsx(n.code,{children:`is()`}),` uses the `,c.jsx(n.code,{children:`width <= 8`}),` threshold and excludes `,c.jsx(n.code,{children:`-1`}),`; it is a heuristic rather than an operating-system check.`]}),`
`,c.jsxs(n.p,{children:[`Removing the cache with `,c.jsx(n.code,{children:`getStorage().remove()`}),` allows a new measurement on the next call. JSDOM does not calculate actual scrollbar dimensions: verifying pixel values requires a browser with layout.`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { ScrollbarWidth } from '@dxtmisha/functional-basic'

const width = await ScrollbarWidth.get()
console.log(width) // 17 (Windows), 0 (macOS)

if (await ScrollbarWidth.is()) {
  // Overlay scroll — no width compensation needed
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};