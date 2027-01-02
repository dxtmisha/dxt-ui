import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Events & Input/isArrow - Check for arrow key press`}),`
`,c.jsx(t.h1,{id:`isarrow`,children:c.jsx(t.code,{children:`isArrow`})}),`
`,c.jsxs(t.p,{children:[`Checks if the pressed key or key name string is one of the directional arrow keys (`,c.jsx(t.code,{children:`ArrowUp`}),`, `,c.jsx(t.code,{children:`ArrowDown`}),`, `,c.jsx(t.code,{children:`ArrowLeft`}),`, or `,c.jsx(t.code,{children:`ArrowRight`}),`). This function is useful for handling 1D/2D keyboard navigation while supporting accessibility (a11y), IME composition safety, and older browsers.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: KeyboardEvent | Event | string | null`}),` — the keyboard event object or key name string.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if a directional arrow key is matched (and IME composition is not active for event objects), otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Supported values and event properties:`}),`
The function checks the following values for maximum compatibility:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`String value / `,c.jsx(t.code,{children:`event.key`}),` / `,c.jsx(t.code,{children:`event.code`}),`: `,c.jsx(t.code,{children:`'ArrowUp'`}),`, `,c.jsx(t.code,{children:`'ArrowDown'`}),`, `,c.jsx(t.code,{children:`'ArrowLeft'`}),`, `,c.jsx(t.code,{children:`'ArrowRight'`})]}),`
`,c.jsxs(t.li,{children:[`Legacy `,c.jsx(t.code,{children:`event.keyCode`}),`: `,c.jsx(t.code,{children:`37`}),` (Left), `,c.jsx(t.code,{children:`38`}),` (Up), `,c.jsx(t.code,{children:`39`}),` (Right), `,c.jsx(t.code,{children:`40`}),` (Down)`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isArrow } from '@dxtmisha/functional-basic'

const onKeyDown = (event: KeyboardEvent) => {
  if (isArrow(event)) {
    event.preventDefault()
    // Perform directional navigation
  }
}

// Or validate a direction string directly
isArrow('ArrowRight') // true
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};