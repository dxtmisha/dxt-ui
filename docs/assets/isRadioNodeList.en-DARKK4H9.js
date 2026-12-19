import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isRadioNodeList - Check if value is a RadioNodeList`}),`
`,c.jsx(n.h1,{id:`isradionodelist`,children:c.jsx(n.code,{children:`isRadioNodeList`})}),`
`,c.jsxs(n.p,{children:[`Checks whether the provided value is an instance of `,c.jsx(n.code,{children:`RadioNodeList`}),` (for example, returned by `,c.jsx(n.code,{children:`form.elements.namedItem(name)`}),` when multiple form controls share the same `,c.jsx(n.code,{children:`name`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Safely checks `,c.jsx(n.code,{children:`typeof RadioNodeList === 'function'`}),` before running `,c.jsx(n.code,{children:`value instanceof RadioNodeList`}),`, so it returns `,c.jsx(n.code,{children:`false`}),` without throwing in SSR or non-DOM environments where the global `,c.jsx(n.code,{children:`RadioNodeList`}),` constructor is unavailable.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — The input value of any type to check.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`value is RadioNodeList`}),` (`,c.jsx(n.code,{children:`boolean`}),`) — Returns `,c.jsx(n.code,{children:`true`}),` if `,c.jsx(n.code,{children:`value`}),` is a `,c.jsx(n.code,{children:`RadioNodeList`}),` instance, otherwise `,c.jsx(n.code,{children:`false`}),`. Acts as a TypeScript type guard narrowing `,c.jsx(n.code,{children:`value`}),` to `,c.jsx(n.code,{children:`RadioNodeList`}),`.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isRadioNodeList } from '@dxtmisha/functional-basic'

const control = form.elements.namedItem('tier')

if (isRadioNodeList(control)) {
  console.log(control.value, control.length)
}

console.log(isRadioNodeList(document.querySelectorAll('input'))) // false
console.log(isRadioNodeList(null)) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};