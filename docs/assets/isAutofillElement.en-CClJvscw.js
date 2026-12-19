import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/isAutofillElement - Check if element is autofilled`}),`
`,c.jsx(n.h1,{id:`isautofillelement`,children:c.jsx(n.code,{children:`isAutofillElement`})}),`
`,c.jsxs(n.p,{children:[`Checks whether an element currently matches browser autofill pseudo-classes (`,c.jsx(n.code,{children:`:autofill`}),`, `,c.jsx(n.code,{children:`:-webkit-autofill`}),`, `,c.jsx(n.code,{children:`:-moz-ui-autofill`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Each pseudo-class is tested individually inside `,c.jsx(n.code,{children:`try/catch`}),` because calling `,c.jsx(n.code,{children:`element.matches()`}),` with a comma-separated list throws a `,c.jsx(n.code,{children:`SyntaxError`}),` if any vendor pseudo-class is unsupported by the current browser.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementSelectors?: ElementOrString<E> | null`}),` — a CSS selector, `,c.jsx(n.code,{children:`Element`}),`, or `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if the element matches any autofill pseudo-class, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isAutofillElement } from '@dxtmisha/functional-basic'

const input = document.querySelector<HTMLInputElement>('input[autocomplete="tel"]')

if (isAutofillElement(input)) {
  console.log('Browser autofill applied')
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};