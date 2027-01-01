import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Numbers & Math/toNumberByMax - Converting to a number with a maximum limit`}),`
`,c.jsx(n.h1,{id:`tonumberbymax`,children:c.jsx(n.code,{children:`toNumberByMax`})}),`
`,c.jsxs(n.p,{children:[`Converts the input value to a number and, if it exceeds the specified maximum, returns a string with a `,c.jsx(n.code,{children:`+`}),` symbol at the end. Optionally performs localized formatting of the result.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: NumberOrString | null`}),` — The input value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`max?: NumberOrString | null`}),` — The maximum allowed value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`formatting?: boolean`}),` — Flag to enable formatting via `,c.jsx(n.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`language?: string`}),` — Language code for formatting (e.g., `,c.jsx(n.code,{children:`'en-US'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`string | number`}),` — A formatted string (e.g., `,c.jsx(n.code,{children:`'99+'`}),`) or a number.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toNumberByMax } from '@dxtmisha/functional-basic'

console.log(toNumberByMax(150, 99)) // '99+'
console.log(toNumberByMax(50, 99)) // 50
console.log(toNumberByMax(1000, 500, true, 'en-US')) // '500+'
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};