import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/initScrollbarOffset - Initialize scrollbar offset`}),`
`,c.jsx(n.h1,{id:`initscrollbaroffset`,children:c.jsx(n.code,{children:`initScrollbarOffset`})}),`
`,c.jsxs(n.p,{children:[`Measures scrollbar width through `,c.jsx(n.code,{children:`ScrollbarWidth.get()`}),` and writes the pixel value to the `,c.jsx(n.code,{children:`--sys-scrollbar-offset`}),` CSS custom property on `,c.jsx(n.code,{children:`document.body`}),`.`]}),`
`,c.jsx(n.p,{children:`The value can be used to compensate for the space occupied by a scrollbar when locking page scrolling for an overlay.`}),`
`,c.jsxs(n.p,{children:[`Outside a DOM runtime, or when `,c.jsx(n.code,{children:`document.body`}),` is unavailable, the function resolves without measuring or writing. It does not wait for the body to appear. Zero-width scrollbars produce `,c.jsx(n.code,{children:`0px`}),`; fractional measurements are preserved. Measurement failures reject the returned promise.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),`
This function does not accept any arguments.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`Promise<void>`}),` — Resolves after the CSS property is written or after an early exit without a DOM/body. No value is returned.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { initScrollbarOffset } from '@dxtmisha/functional-basic'

// Triggers sizing capture on app startup
await initScrollbarOffset()

// Utilize styling later implicitly:
// body[data-scroll-locked] { padding-right: var(--sys-scrollbar-offset, 0px); }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};