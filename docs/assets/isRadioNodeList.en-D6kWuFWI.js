import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isRadioNodeList - Check if value is a RadioNodeList`}),`
`,c.jsx(t.h1,{id:`isradionodelist`,children:c.jsx(t.code,{children:`isRadioNodeList`})}),`
`,c.jsxs(t.p,{children:[`Checks whether the provided value is an instance of `,c.jsx(t.code,{children:`RadioNodeList`}),` (for example, returned by `,c.jsx(t.code,{children:`form.elements.namedItem(name)`}),` when multiple form controls share the same `,c.jsx(t.code,{children:`name`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Safely checks `,c.jsx(t.code,{children:`typeof RadioNodeList === 'function'`}),` before running `,c.jsx(t.code,{children:`value instanceof RadioNodeList`}),`, so it returns `,c.jsx(t.code,{children:`false`}),` without throwing in SSR or non-DOM environments where the global `,c.jsx(t.code,{children:`RadioNodeList`}),` constructor is unavailable.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — The input value of any type to check.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`value is RadioNodeList`}),` (`,c.jsx(t.code,{children:`boolean`}),`) — Returns `,c.jsx(t.code,{children:`true`}),` if `,c.jsx(t.code,{children:`value`}),` is a `,c.jsx(t.code,{children:`RadioNodeList`}),` instance, otherwise `,c.jsx(t.code,{children:`false`}),`. Acts as a TypeScript type guard narrowing `,c.jsx(t.code,{children:`value`}),` to `,c.jsx(t.code,{children:`RadioNodeList`}),`.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isRadioNodeList } from '@dxtmisha/functional-basic'

const control = form.elements.namedItem('tier')

if (isRadioNodeList(control)) {
  console.log(control.value, control.length)
}

console.log(isRadioNodeList(document.querySelectorAll('input'))) // false
console.log(isRadioNodeList(null)) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};