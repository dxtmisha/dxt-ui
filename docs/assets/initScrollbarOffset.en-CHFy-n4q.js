import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/initScrollbarOffset - Initialize scrollbar offset`}),`
`,c.jsx(r.h1,{id:`initscrollbaroffset`,children:c.jsx(r.code,{children:`initScrollbarOffset`})}),`
`,c.jsxs(r.p,{children:[`Measures scrollbar width through `,c.jsx(r.code,{children:`ScrollbarWidth.get()`}),` and writes the pixel value to the `,c.jsx(r.code,{children:`--sys-scrollbar-offset`}),` CSS custom property on `,c.jsx(r.code,{children:`document.body`}),`.`]}),`
`,c.jsx(r.p,{children:`The value can be used to compensate for the space occupied by a scrollbar when locking page scrolling for an overlay.`}),`
`,c.jsxs(r.p,{children:[`Outside a DOM runtime, or when `,c.jsx(r.code,{children:`document.body`}),` is unavailable, the function resolves without measuring or writing. It does not wait for the body to appear. Zero-width scrollbars produce `,c.jsx(r.code,{children:`0px`}),`; fractional measurements are preserved. Measurement failures reject the returned promise.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Parameters:`}),`
This function does not accept any arguments.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`Promise<void>`}),` — Resolves after the CSS property is written or after an early exit without a DOM/body. No value is returned.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { initScrollbarOffset } from '@dxtmisha/functional-basic'

// Triggers sizing capture on app startup
await initScrollbarOffset()

// Utilize styling later implicitly:
// body[data-scroll-locked] { padding-right: var(--sys-scrollbar-offset, 0px); }
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};