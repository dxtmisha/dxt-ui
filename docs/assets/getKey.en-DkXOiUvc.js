import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Events & Input/getKey - Get pressed key code`}),`
`,c.jsx(t.h1,{id:`getkey`,children:c.jsx(t.code,{children:`getKey`})}),`
`,c.jsxs(t.p,{children:[`Returns the code or name of the key that was pressed, based on the `,c.jsx(t.code,{children:`KeyboardEvent`}),` object. This utility normalizes retrieving the key identifier by safely attempting properties in the following priority order: `,c.jsx(t.code,{children:`event.key`}),` → `,c.jsx(t.code,{children:`event.code`}),` → stringified `,c.jsx(t.code,{children:`event.keyCode`}),`. If all fail, it returns `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:`Nullish values are ignored. An empty key or code is preserved instead of falling back to the next property.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: KeyboardEvent | null`}),` — The keyboard event object (triggered by `,c.jsx(t.code,{children:`keydown`}),`, `,c.jsx(t.code,{children:`keyup`}),`, or `,c.jsx(t.code,{children:`keypress`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`string | number | undefined`}),` — The name or code of the pressed key (e.g., `,c.jsx(t.code,{children:`'Enter'`}),`, `,c.jsx(t.code,{children:`'Escape'`}),`, `,c.jsx(t.code,{children:`'A'`}),`), or `,c.jsx(t.code,{children:`undefined`}),` if unavailable.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getKey } from '@dxtmisha/functional-basic'

document.addEventListener('keydown', (event) => {
  const keyName = getKey(event)
  
  if (keyName === 'Escape') {
    console.log('User pressed Escape! Closing menu.')
  }
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};