import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Classes/ScrollbarWidthRef - Scrollbar Width`}),`
`,c.jsx(t.h1,{id:`scrollbarwidthref-class`,children:`ScrollbarWidthRef Class`}),`
`,c.jsxs(t.p,{children:[`Reactive wrapper for asynchronous scrollbar measurement. In a DOM runtime it requests the scrollbar flag and pixel width independently through `,c.jsx(t.code,{children:`ScrollbarWidth`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Initial state`}),` — `,c.jsx(t.code,{children:`item`}),` is undefined and `,c.jsx(t.code,{children:`width`}),` is 0.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Independent results`}),` — flag and width may resolve in either order.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR safety`}),` — no browser measurement is requested outside a DOM runtime.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor()`})}),`
`,c.jsx(t.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`is`}),` means the flag is defined: both `,c.jsx(t.code,{children:`true`}),` and `,c.jsx(t.code,{children:`false`}),` set readiness to true. It does not guarantee that the independent width promise has completed. The wrapper performs one measurement at construction and does not subscribe to resize events. It has no public methods beyond construction.`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ScrollbarWidthRef } from '@dxtmisha/functional'

const scrollbar = /*#__PURE__*/ new ScrollbarWidthRef()
const ready = scrollbar.is
const width = scrollbar.width
`})}),`
`,c.jsx(t.h2,{id:`properties`,children:`Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: Ref<boolean | undefined>`}),` — Result of ScrollbarWidth.is(): true for a measured width other than -1 that is at most 8 pixels; initially undefined.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`width: Ref<number>`}),` — Width in pixels; initially 0 and updated independently.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is: ComputedRef<boolean>`}),` — True once item is defined, regardless of the flag value or width readiness.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.p,{children:`No public methods; use the properties described above.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};