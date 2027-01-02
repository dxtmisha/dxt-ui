import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/initScrollbarOffset - Initialize scrollbar offset`}),`
`,c.jsx(t.h1,{id:`initscrollbaroffset`,children:c.jsx(t.code,{children:`initScrollbarOffset`})}),`
`,c.jsxs(t.p,{children:[`Measures scrollbar width through `,c.jsx(t.code,{children:`ScrollbarWidth.get()`}),` and writes the pixel value to the `,c.jsx(t.code,{children:`--sys-scrollbar-offset`}),` CSS custom property on `,c.jsx(t.code,{children:`document.body`}),`.`]}),`
`,c.jsx(t.p,{children:`The value can be used to compensate for the space occupied by a scrollbar when locking page scrolling for an overlay.`}),`
`,c.jsxs(t.p,{children:[`Outside a DOM runtime, or when `,c.jsx(t.code,{children:`document.body`}),` is unavailable, the function resolves without measuring or writing. It does not wait for the body to appear. Zero-width scrollbars produce `,c.jsx(t.code,{children:`0px`}),`; fractional measurements are preserved. Measurement failures reject the returned promise.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),`
This function does not accept any arguments.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`Promise<void>`}),` — Resolves after the CSS property is written or after an early exit without a DOM/body. No value is returned.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { initScrollbarOffset } from '@dxtmisha/functional-basic'

// Triggers sizing capture on app startup
await initScrollbarOffset()

// Utilize styling later implicitly:
// body[data-scroll-locked] { padding-right: var(--sys-scrollbar-offset, 0px); }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};