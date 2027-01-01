import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Events & Input/isArrow - Check for arrow key press`}),`
`,c.jsx(n.h1,{id:`isarrow`,children:c.jsx(n.code,{children:`isArrow`})}),`
`,c.jsxs(n.p,{children:[`Checks if the pressed key or key name string is one of the directional arrow keys (`,c.jsx(n.code,{children:`ArrowUp`}),`, `,c.jsx(n.code,{children:`ArrowDown`}),`, `,c.jsx(n.code,{children:`ArrowLeft`}),`, or `,c.jsx(n.code,{children:`ArrowRight`}),`). This function is useful for handling 1D/2D keyboard navigation while supporting accessibility (a11y), IME composition safety, and older browsers.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: KeyboardEvent | Event | string | null`}),` — the keyboard event object or key name string.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if a directional arrow key is matched (and IME composition is not active for event objects), otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Supported values and event properties:`}),`
The function checks the following values for maximum compatibility:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`String value / `,c.jsx(n.code,{children:`event.key`}),` / `,c.jsx(n.code,{children:`event.code`}),`: `,c.jsx(n.code,{children:`'ArrowUp'`}),`, `,c.jsx(n.code,{children:`'ArrowDown'`}),`, `,c.jsx(n.code,{children:`'ArrowLeft'`}),`, `,c.jsx(n.code,{children:`'ArrowRight'`})]}),`
`,c.jsxs(n.li,{children:[`Legacy `,c.jsx(n.code,{children:`event.keyCode`}),`: `,c.jsx(n.code,{children:`37`}),` (Left), `,c.jsx(n.code,{children:`38`}),` (Up), `,c.jsx(n.code,{children:`39`}),` (Right), `,c.jsx(n.code,{children:`40`}),` (Down)`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isArrow } from '@dxtmisha/functional-basic'

const onKeyDown = (event: KeyboardEvent) => {
  if (isArrow(event)) {
    event.preventDefault()
    // Perform directional navigation
  }
}

// Or validate a direction string directly
isArrow('ArrowRight') // true
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};