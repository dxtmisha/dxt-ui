import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/goScrollSmooth - Smooth scrolling to element`}),`
`,c.jsx(t.h1,{id:`goscrollsmooth`,children:c.jsx(t.code,{children:`goScrollSmooth`})}),`
`,c.jsx(t.p,{children:`Provides a smooth scrolling experience navigating the browser window or container to the designated element.`}),`
`,c.jsxs(t.p,{children:[`The function first verifies whether the target element supports the native `,c.jsx(t.code,{children:`scrollIntoView`}),` method. If it does, and no `,c.jsx(t.code,{children:`shift`}),` (offset) parameter is given, it relies on the browser's native implementation. Conversely, when a `,c.jsx(t.code,{children:`shift`}),` is required (for instance, to clear a fixed header), the function calculates the offset using `,c.jsx(t.code,{children:`getBoundingClientRect`}),` and delegates the scrolling to `,c.jsx(t.code,{children:`window.scrollTo`}),`.`]}),`
`,c.jsxs(t.p,{children:[`The native path applies `,c.jsx(t.code,{children:`behavior`}),`, `,c.jsx(t.code,{children:`block`}),`, and `,c.jsx(t.code,{children:`inline`}),`, defaulting to `,c.jsx(t.code,{children:`'smooth'`}),`, `,c.jsx(t.code,{children:`'start'`}),`, and `,c.jsx(t.code,{children:`'start'`}),`. A non-zero `,c.jsx(t.code,{children:`shift`}),`, or a missing `,c.jsx(t.code,{children:`scrollIntoView`}),`, selects a vertical window-only fallback: `,c.jsx(t.code,{children:`behavior`}),` and `,c.jsx(t.code,{children:`block`}),` are used, while `,c.jsx(t.code,{children:`inline`}),` and nested scroll containers are not handled by that path. Outside a DOM runtime, or without a target element, the function does nothing.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: HTMLElement | Element | null`}),` — The target element (`,c.jsx(t.code,{children:`HTMLElement`}),` or `,c.jsx(t.code,{children:`Element`}),`) to scroll to. Safely handles `,c.jsx(t.code,{children:`null`}),` and `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ScrollIntoViewOptions`}),` — (Optional) Configuration options forwarded to `,c.jsx(t.code,{children:`scrollIntoView`}),` (e.g., `,c.jsx(t.code,{children:`behavior`}),`, `,c.jsx(t.code,{children:`block`}),`, `,c.jsx(t.code,{children:`inline`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`shift?: number`}),` — (Optional) Top margin offset (in pixels) applied to prevent the targeted element from being obscured by sticky/fixed navigation components. Defaults to `,c.jsx(t.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`void`}),` — The function does not return a value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { goScrollSmooth } from '@dxtmisha/functional-basic'

const section = document.getElementById('contact-us')

// Standard smooth scroll to element execution
goScrollSmooth(section)

// Scroll resolving a 60px shift (safeguarding past a fixed header)
goScrollSmooth(section, { behavior: 'smooth' }, 60)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};