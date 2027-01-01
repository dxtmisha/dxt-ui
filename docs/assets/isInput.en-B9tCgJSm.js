import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/isInput - Check for input element`}),`
`,c.jsx(t.h1,{id:`isinput`,children:c.jsx(t.code,{children:`isInput`})}),`
`,c.jsxs(t.p,{children:[`Checks whether an `,c.jsx(t.code,{children:`HTMLElement`}),` is an input field (`,c.jsx(t.code,{children:`input`}),`, `,c.jsx(t.code,{children:`textarea`}),`, `,c.jsx(t.code,{children:`select`}),`) or editable content. An explicit `,c.jsx(t.code,{children:`contenteditable="false"`}),` does not make an ordinary element editable; empty or `,c.jsx(t.code,{children:`"true"`}),` attributes are supported, as is the browser's `,c.jsx(t.code,{children:`isContentEditable`}),` state.`]}),`
`,c.jsxs(t.p,{children:[`Returns `,c.jsx(t.code,{children:`false`}),` in SSR and for arbitrary values, non-HTML nodes, or non-editable HTML elements. By default, truthy `,c.jsx(t.code,{children:`disabled`}),` or `,c.jsx(t.code,{children:`readOnly`}),` properties exclude the element. Passing `,c.jsx(t.code,{children:`true`}),` as the second argument bypasses only these property checks; it does not make a non-input element qualify.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: unknown`}),` — the element or value to check.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`includeDisabled?: boolean`}),` — (Optional) if `,c.jsx(t.code,{children:`true`}),`, does not check `,c.jsx(t.code,{children:`readOnly`}),` and `,c.jsx(t.code,{children:`disabled`}),` properties (returns `,c.jsx(t.code,{children:`true`}),` even for disabled or readonly input elements).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` (`,c.jsx(t.code,{children:`element is HTMLElement`}),`) — `,c.jsx(t.code,{children:`true`}),` if the element is an input field or editable, otherwise `,c.jsx(t.code,{children:`false`}),`. Acts as a TypeScript type guard narrowing `,c.jsx(t.code,{children:`element`}),` to `,c.jsx(t.code,{children:`HTMLElement`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isInput } from '@dxtmisha/functional-basic'

const input = document.createElement('input')
isInput(input) // true

const div = document.createElement('div')
isInput(div) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};