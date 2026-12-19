import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Classes/ScrollbarWidthRef - Scrollbar Width`}),`
`,c.jsx(n.h1,{id:`scrollbarwidthref-class`,children:`ScrollbarWidthRef Class`}),`
`,c.jsxs(n.p,{children:[`Reactive wrapper for asynchronous scrollbar measurement. In a DOM runtime it requests the scrollbar flag and pixel width independently through `,c.jsx(n.code,{children:`ScrollbarWidth`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Initial state`}),` — `,c.jsx(n.code,{children:`item`}),` is undefined and `,c.jsx(n.code,{children:`width`}),` is 0.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Independent results`}),` — flag and width may resolve in either order.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR safety`}),` — no browser measurement is requested outside a DOM runtime.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor()`})}),`
`,c.jsx(n.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`is`}),` means the flag is defined: both `,c.jsx(n.code,{children:`true`}),` and `,c.jsx(n.code,{children:`false`}),` set readiness to true. It does not guarantee that the independent width promise has completed. The wrapper performs one measurement at construction and does not subscribe to resize events. It has no public methods beyond construction.`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ScrollbarWidthRef } from '@dxtmisha/functional'

const scrollbar = /*#__PURE__*/ new ScrollbarWidthRef()
const ready = scrollbar.is
const width = scrollbar.width
`})}),`
`,c.jsx(n.h2,{id:`properties`,children:`Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: Ref<boolean | undefined>`}),` — Result of ScrollbarWidth.is(): true for a measured width other than -1 that is at most 8 pixels; initially undefined.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`width: Ref<number>`}),` — Width in pixels; initially 0 and updated independently.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is: ComputedRef<boolean>`}),` — True once item is defined, regardless of the flag value or width readiness.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.p,{children:`No public methods; use the properties described above.`})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};