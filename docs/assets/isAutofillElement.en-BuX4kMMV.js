import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/isAutofillElement - Check if element is autofilled`}),`
`,c.jsx(t.h1,{id:`isautofillelement`,children:c.jsx(t.code,{children:`isAutofillElement`})}),`
`,c.jsxs(t.p,{children:[`Checks whether an element currently matches browser autofill pseudo-classes (`,c.jsx(t.code,{children:`:autofill`}),`, `,c.jsx(t.code,{children:`:-webkit-autofill`}),`, `,c.jsx(t.code,{children:`:-moz-ui-autofill`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Each pseudo-class is tested individually inside `,c.jsx(t.code,{children:`try/catch`}),` because calling `,c.jsx(t.code,{children:`element.matches()`}),` with a comma-separated list throws a `,c.jsx(t.code,{children:`SyntaxError`}),` if any vendor pseudo-class is unsupported by the current browser.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementSelectors?: ElementOrString<E> | null`}),` — a CSS selector, `,c.jsx(t.code,{children:`Element`}),`, or `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if the element matches any autofill pseudo-class, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isAutofillElement } from '@dxtmisha/functional-basic'

const input = document.querySelector<HTMLInputElement>('input[autocomplete="tel"]')

if (isAutofillElement(input)) {
  console.log('Browser autofill applied')
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};