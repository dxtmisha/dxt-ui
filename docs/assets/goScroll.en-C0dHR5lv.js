import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/goScroll - Quick scroll change`}),`
`,c.jsx(t.h1,{id:`goscroll`,children:c.jsx(t.code,{children:`goScroll`})}),`
`,c.jsx(t.p,{children:`Quickly adjusts the container's vertical scroll position to bring a target element into view (scroll-into-view) if it is outside the visible boundary, or centers it relative to a reference element. Scrolling is confined strictly to the container and does not affect outer window scrolling.`}),`
`,c.jsxs(t.p,{children:[`SSR calls, missing target or container elements, unmatched container selectors, and containers without vertical overflow are ignored. `,c.jsx(t.code,{children:`indent`}),` applies to boundary scrolling when `,c.jsx(t.code,{children:`elementCenter`}),` is not provided; centering uses the reference element without this additional spacing.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`target?: string | HTMLElement | null`}),` — CSS selector to resolve the nearest ancestor container or the scrollable container element itself.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementTo?: HTMLElement | null`}),` — The target element to scroll into view.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementCenter?: HTMLElement | null`}),` — (Optional) Reference element to center the target element against.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`indent?: number`}),` — (Optional) Additional padding indent in pixels from the boundary. Defaults to `,c.jsx(t.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`void`}),` — Performs the scroll side-effect and returns nothing.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { goScroll } from '@dxtmisha/functional-basic'

const container = document.querySelector<HTMLElement>('.container')
const target = document.querySelector<HTMLElement>('.target')

// Option 1: Find container via selector through closest
goScroll('.container', target)

// Option 2: Pass container element directly with optional indent
if (container && target) {
  goScroll(container, target, null, 16)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};