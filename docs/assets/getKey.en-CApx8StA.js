import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Events & Input/getKey - Get pressed key code`}),`
`,c.jsx(n.h1,{id:`getkey`,children:c.jsx(n.code,{children:`getKey`})}),`
`,c.jsxs(n.p,{children:[`Returns the code or name of the key that was pressed, based on the `,c.jsx(n.code,{children:`KeyboardEvent`}),` object. This utility normalizes retrieving the key identifier by safely attempting properties in the following priority order: `,c.jsx(n.code,{children:`event.key`}),` → `,c.jsx(n.code,{children:`event.code`}),` → stringified `,c.jsx(n.code,{children:`event.keyCode`}),`. If all fail, it returns `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:`Nullish values are ignored. An empty key or code is preserved instead of falling back to the next property.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: KeyboardEvent | null`}),` — The keyboard event object (triggered by `,c.jsx(n.code,{children:`keydown`}),`, `,c.jsx(n.code,{children:`keyup`}),`, or `,c.jsx(n.code,{children:`keypress`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`string | number | undefined`}),` — The name or code of the pressed key (e.g., `,c.jsx(n.code,{children:`'Enter'`}),`, `,c.jsx(n.code,{children:`'Escape'`}),`, `,c.jsx(n.code,{children:`'A'`}),`), or `,c.jsx(n.code,{children:`undefined`}),` if unavailable.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getKey } from '@dxtmisha/functional-basic'

document.addEventListener('keydown', (event) => {
  const keyName = getKey(event)
  
  if (keyName === 'Escape') {
    console.log('User pressed Escape! Closing menu.')
  }
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};