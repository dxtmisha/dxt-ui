import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/ScrollbarWidth - Scrollbar Width`}),`
`,c.jsx(t.h1,{id:`scrollbarwidth-class`,children:`ScrollbarWidth Class`}),`
`,c.jsxs(t.p,{children:[`A static class for asynchronously measuring the browser scrollbar width. The result is cached in `,c.jsx(t.code,{children:`DataStorage`}),` and recalculated only once per session.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Caching`}),` — width is measured only once, then read from cache.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Async Measurement`}),` — reads a temporary element's dimensions in `,c.jsx(t.code,{children:`requestAnimationFrame`}),` before painting the frame, then removes the element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Overlay Scroll Detection`}),` — `,c.jsx(t.code,{children:`is()`}),` checks if the scrollbar is "overlay" (width ≤ 8px), typical of macOS and mobile browsers.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`The class is `,c.jsx(t.strong,{children:`static`}),`. Methods can be called directly without creating an object instance.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Features:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Caching`}),` — data is stored in `,c.jsx(t.code,{children:`DataStorage`}),` and not recalculated on subsequent calls.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Persistence`}),` — the value is preserved across page reloads (session storage).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ScrollbarWidth } from '@dxtmisha/functional-basic'

// Static method call
const width = await ScrollbarWidth.get()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` if the scrollbar is overlay (width ≤ 8px, macOS / mobile).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): Promise<number>`}),` — scrollbar width in pixels. On first call, measures via a temporary DOM element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCalculate(): boolean`}),` — returns a flag indicating if width calculation is currently in progress.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStorage(): DataStorage<number>`}),` — returns the `,c.jsx(t.code,{children:`DataStorage`}),` instance used for caching the scrollbar width.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Concurrent `,c.jsx(t.code,{children:`get()`}),` and `,c.jsx(t.code,{children:`is()`}),` calls share one measurement. Call them after `,c.jsx(t.code,{children:`document.body`}),` is available. Without a DOM, `,c.jsx(t.code,{children:`get()`}),` returns `,c.jsx(t.code,{children:`0`}),` and `,c.jsx(t.code,{children:`is()`}),` returns `,c.jsx(t.code,{children:`true`}),` without accessing storage. `,c.jsx(t.code,{children:`is()`}),` uses the `,c.jsx(t.code,{children:`width <= 8`}),` threshold and excludes `,c.jsx(t.code,{children:`-1`}),`; it is a heuristic rather than an operating-system check.`]}),`
`,c.jsxs(t.p,{children:[`Removing the cache with `,c.jsx(t.code,{children:`getStorage().remove()`}),` allows a new measurement on the next call. JSDOM does not calculate actual scrollbar dimensions: verifying pixel values requires a browser with layout.`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ScrollbarWidth } from '@dxtmisha/functional-basic'

const width = await ScrollbarWidth.get()
console.log(width) // 17 (Windows), 0 (macOS)

if (await ScrollbarWidth.is()) {
  // Overlay scroll — no width compensation needed
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};