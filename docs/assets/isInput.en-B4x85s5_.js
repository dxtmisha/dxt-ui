import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/isInput - Check for input element`}),`
`,c.jsx(n.h1,{id:`isinput`,children:c.jsx(n.code,{children:`isInput`})}),`
`,c.jsxs(n.p,{children:[`Checks whether an `,c.jsx(n.code,{children:`HTMLElement`}),` is an input field (`,c.jsx(n.code,{children:`input`}),`, `,c.jsx(n.code,{children:`textarea`}),`, `,c.jsx(n.code,{children:`select`}),`) or editable content. An explicit `,c.jsx(n.code,{children:`contenteditable="false"`}),` does not make an ordinary element editable; empty or `,c.jsx(n.code,{children:`"true"`}),` attributes are supported, as is the browser's `,c.jsx(n.code,{children:`isContentEditable`}),` state.`]}),`
`,c.jsxs(n.p,{children:[`Returns `,c.jsx(n.code,{children:`false`}),` in SSR and for arbitrary values, non-HTML nodes, or non-editable HTML elements. By default, truthy `,c.jsx(n.code,{children:`disabled`}),` or `,c.jsx(n.code,{children:`readOnly`}),` properties exclude the element. Passing `,c.jsx(n.code,{children:`true`}),` as the second argument bypasses only these property checks; it does not make a non-input element qualify.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: unknown`}),` — the element or value to check.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`includeDisabled?: boolean`}),` — (Optional) if `,c.jsx(n.code,{children:`true`}),`, does not check `,c.jsx(n.code,{children:`readOnly`}),` and `,c.jsx(n.code,{children:`disabled`}),` properties (returns `,c.jsx(n.code,{children:`true`}),` even for disabled or readonly input elements).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` (`,c.jsx(n.code,{children:`element is HTMLElement`}),`) — `,c.jsx(n.code,{children:`true`}),` if the element is an input field or editable, otherwise `,c.jsx(n.code,{children:`false`}),`. Acts as a TypeScript type guard narrowing `,c.jsx(n.code,{children:`element`}),` to `,c.jsx(n.code,{children:`HTMLElement`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isInput } from '@dxtmisha/functional-basic'

const input = document.createElement('input')
isInput(input) // true

const div = document.createElement('div')
isInput(div) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};