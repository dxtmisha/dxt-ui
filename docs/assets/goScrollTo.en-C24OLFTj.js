import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/goScrollTo - Scroll container to element`}),`
`,c.jsx(n.h1,{id:`goscrollto`,children:c.jsx(n.code,{children:`goScrollTo`})}),`
`,c.jsxs(n.p,{children:[`Executes scrolling within a defined container element to ensure that the designated child target element falls into the visible area. The function retrieves the bounding client rects (`,c.jsx(n.code,{children:`getBoundingClientRect`}),`) of both elements, accounts for container borders (`,c.jsx(n.code,{children:`clientTop`}),` and `,c.jsx(n.code,{children:`clientLeft`}),`), and applies the `,c.jsx(n.code,{children:`scrollBy`}),` method (with an automatic fallback to `,c.jsx(n.code,{children:`scrollTop`}),` / `,c.jsx(n.code,{children:`scrollLeft`}),` if unavailable).`]}),`
`,c.jsxs(n.p,{children:[`The target's top-left corner is aligned with the container's inner top-left edge on both axes, even if the target is already visible. The direct `,c.jsx(n.code,{children:`scrollTop`}),` / `,c.jsx(n.code,{children:`scrollLeft`}),` fallback applies the position immediately. SSR calls and missing elements are ignored.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`container?: HTMLElement | Element | null`}),` — The parent scroll container element. Safely handles `,c.jsx(n.code,{children:`null`}),` and `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementTo?: HTMLElement | Element | null`}),` — The targeted goal element (normally nestled within the container parent) needing focus.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`behavior?: ScrollBehavior`}),` — (Optional) Adjusts the scroll animation style, defers to `,c.jsx(n.code,{children:`'smooth'`}),` automatically.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`void`}),` — Commits the side-effect scroll adjustment and returns nothing.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { goScrollTo } from '@dxtmisha/functional-basic'

const list = document.getElementById('item-list')
const targetItem = document.getElementById('item-42')

// Safely animates scrolling across the list down to item 42
goScrollTo(list, targetItem)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};