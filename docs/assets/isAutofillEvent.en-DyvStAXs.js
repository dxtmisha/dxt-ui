import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/isAutofillEvent - Check if event is browser autofill`}),`
`,c.jsx(n.h1,{id:`isautofillevent`,children:c.jsx(n.code,{children:`isAutofillEvent`})}),`
`,c.jsxs(n.p,{children:[`Checks whether an `,c.jsx(n.code,{children:`input`}),` event was triggered by browser autofill (`,c.jsx(n.code,{children:`inputType === 'insertReplacementText'`}),`, missing/empty `,c.jsx(n.code,{children:`inputType`}),`, or the target element matching `,c.jsx(n.code,{children:`isAutofillElement`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: Event | null`}),` — the DOM event to inspect.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementSelectors?: ElementOrString<E> | null`}),` — optional target element or CSS selector (defaults to `,c.jsx(n.code,{children:`event.target`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if the event corresponds to browser autofill, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isAutofillEvent } from '@dxtmisha/functional-basic'

input.addEventListener('input', (event) => {
  if (isAutofillEvent(event)) {
    console.log('Input updated by browser autofill')
  }
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};