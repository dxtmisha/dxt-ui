import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/goScroll - Quick scroll change`}),`
`,c.jsx(n.h1,{id:`goscroll`,children:c.jsx(n.code,{children:`goScroll`})}),`
`,c.jsx(n.p,{children:`Quickly adjusts the container's vertical scroll position to bring a target element into view (scroll-into-view) if it is outside the visible boundary, or centers it relative to a reference element. Scrolling is confined strictly to the container and does not affect outer window scrolling.`}),`
`,c.jsxs(n.p,{children:[`SSR calls, missing target or container elements, unmatched container selectors, and containers without vertical overflow are ignored. `,c.jsx(n.code,{children:`indent`}),` applies to boundary scrolling when `,c.jsx(n.code,{children:`elementCenter`}),` is not provided; centering uses the reference element without this additional spacing.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`target?: string | HTMLElement | null`}),` — CSS selector to resolve the nearest ancestor container or the scrollable container element itself.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementTo?: HTMLElement | null`}),` — The target element to scroll into view.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementCenter?: HTMLElement | null`}),` — (Optional) Reference element to center the target element against.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`indent?: number`}),` — (Optional) Additional padding indent in pixels from the boundary. Defaults to `,c.jsx(n.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`void`}),` — Performs the scroll side-effect and returns nothing.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { goScroll } from '@dxtmisha/functional-basic'

const container = document.querySelector<HTMLElement>('.container')
const target = document.querySelector<HTMLElement>('.target')

// Option 1: Find container via selector through closest
goScroll('.container', target)

// Option 2: Pass container element directly with optional indent
if (container && target) {
  goScroll(container, target, null, 16)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};