import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Arrays & Collections/getSelectedByList - Value limited to an allowed list`}),`
`,c.jsx(n.h1,{id:`getselectedbylist`,children:c.jsx(n.code,{children:`getSelectedByList`})}),`
`,c.jsx(n.p,{children:`Takes a single candidate (the first element when an array is passed) and returns it only if it is present in the allowed list. Useful for validating query parameters and other external input.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown`}),` — value or array of values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: readonly T[]`}),` — allowed values.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Returns:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`T | undefined`}),` — the candidate if allowed, otherwise `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getSelectedByList } from '@dxtmisha/functional-basic'

const sortList = ['name', 'date'] as const

getSelectedByList('date', sortList) // 'date'
getSelectedByList(['name', 'date'], sortList) // 'name'
getSelectedByList('size', sortList) // undefined
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};