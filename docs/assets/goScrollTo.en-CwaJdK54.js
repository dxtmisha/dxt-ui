import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/goScrollTo - Scroll container to element`}),`
`,c.jsx(t.h1,{id:`goscrollto`,children:c.jsx(t.code,{children:`goScrollTo`})}),`
`,c.jsxs(t.p,{children:[`Executes scrolling within a defined container element to ensure that the designated child target element falls into the visible area. The function retrieves the bounding client rects (`,c.jsx(t.code,{children:`getBoundingClientRect`}),`) of both elements, accounts for container borders (`,c.jsx(t.code,{children:`clientTop`}),` and `,c.jsx(t.code,{children:`clientLeft`}),`), and applies the `,c.jsx(t.code,{children:`scrollBy`}),` method (with an automatic fallback to `,c.jsx(t.code,{children:`scrollTop`}),` / `,c.jsx(t.code,{children:`scrollLeft`}),` if unavailable).`]}),`
`,c.jsxs(t.p,{children:[`The target's top-left corner is aligned with the container's inner top-left edge on both axes, even if the target is already visible. The direct `,c.jsx(t.code,{children:`scrollTop`}),` / `,c.jsx(t.code,{children:`scrollLeft`}),` fallback applies the position immediately. SSR calls and missing elements are ignored.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`container?: HTMLElement | Element | null`}),` — The parent scroll container element. Safely handles `,c.jsx(t.code,{children:`null`}),` and `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementTo?: HTMLElement | Element | null`}),` — The targeted goal element (normally nestled within the container parent) needing focus.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`behavior?: ScrollBehavior`}),` — (Optional) Adjusts the scroll animation style, defers to `,c.jsx(t.code,{children:`'smooth'`}),` automatically.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`void`}),` — Commits the side-effect scroll adjustment and returns nothing.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { goScrollTo } from '@dxtmisha/functional-basic'

const list = document.getElementById('item-list')
const targetItem = document.getElementById('item-42')

// Safely animates scrolling across the list down to item 42
goScrollTo(list, targetItem)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};