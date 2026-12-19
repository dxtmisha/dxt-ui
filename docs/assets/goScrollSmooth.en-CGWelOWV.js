import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/goScrollSmooth - Smooth scrolling to element`}),`
`,c.jsx(n.h1,{id:`goscrollsmooth`,children:c.jsx(n.code,{children:`goScrollSmooth`})}),`
`,c.jsx(n.p,{children:`Provides a smooth scrolling experience navigating the browser window or container to the designated element.`}),`
`,c.jsxs(n.p,{children:[`The function first verifies whether the target element supports the native `,c.jsx(n.code,{children:`scrollIntoView`}),` method. If it does, and no `,c.jsx(n.code,{children:`shift`}),` (offset) parameter is given, it relies on the browser's native implementation. Conversely, when a `,c.jsx(n.code,{children:`shift`}),` is required (for instance, to clear a fixed header), the function calculates the offset using `,c.jsx(n.code,{children:`getBoundingClientRect`}),` and delegates the scrolling to `,c.jsx(n.code,{children:`window.scrollTo`}),`.`]}),`
`,c.jsxs(n.p,{children:[`The native path applies `,c.jsx(n.code,{children:`behavior`}),`, `,c.jsx(n.code,{children:`block`}),`, and `,c.jsx(n.code,{children:`inline`}),`, defaulting to `,c.jsx(n.code,{children:`'smooth'`}),`, `,c.jsx(n.code,{children:`'start'`}),`, and `,c.jsx(n.code,{children:`'start'`}),`. A non-zero `,c.jsx(n.code,{children:`shift`}),`, or a missing `,c.jsx(n.code,{children:`scrollIntoView`}),`, selects a vertical window-only fallback: `,c.jsx(n.code,{children:`behavior`}),` and `,c.jsx(n.code,{children:`block`}),` are used, while `,c.jsx(n.code,{children:`inline`}),` and nested scroll containers are not handled by that path. Outside a DOM runtime, or without a target element, the function does nothing.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: HTMLElement | Element | null`}),` — The target element (`,c.jsx(n.code,{children:`HTMLElement`}),` or `,c.jsx(n.code,{children:`Element`}),`) to scroll to. Safely handles `,c.jsx(n.code,{children:`null`}),` and `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ScrollIntoViewOptions`}),` — (Optional) Configuration options forwarded to `,c.jsx(n.code,{children:`scrollIntoView`}),` (e.g., `,c.jsx(n.code,{children:`behavior`}),`, `,c.jsx(n.code,{children:`block`}),`, `,c.jsx(n.code,{children:`inline`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`shift?: number`}),` — (Optional) Top margin offset (in pixels) applied to prevent the targeted element from being obscured by sticky/fixed navigation components. Defaults to `,c.jsx(n.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`void`}),` — The function does not return a value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { goScrollSmooth } from '@dxtmisha/functional-basic'

const section = document.getElementById('contact-us')

// Standard smooth scroll to element execution
goScrollSmooth(section)

// Scroll resolving a 60px shift (safeguarding past a fixed header)
goScrollSmooth(section, { behavior: 'smooth' }, 60)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};