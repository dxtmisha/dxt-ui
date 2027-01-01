import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Numbers & Math/toNumberByMax - Converting to a number with a maximum limit`}),`
`,c.jsx(t.h1,{id:`tonumberbymax`,children:c.jsx(t.code,{children:`toNumberByMax`})}),`
`,c.jsxs(t.p,{children:[`Converts the input value to a number and, if it exceeds the specified maximum, returns a string with a `,c.jsx(t.code,{children:`+`}),` symbol at the end. Optionally performs localized formatting of the result.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: NumberOrString | null`}),` — The input value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`max?: NumberOrString | null`}),` — The maximum allowed value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`formatting?: boolean`}),` — Flag to enable formatting via `,c.jsx(t.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`language?: string`}),` — Language code for formatting (e.g., `,c.jsx(t.code,{children:`'en-US'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`string | number`}),` — A formatted string (e.g., `,c.jsx(t.code,{children:`'99+'`}),`) or a number.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toNumberByMax } from '@dxtmisha/functional-basic'

console.log(toNumberByMax(150, 99)) // '99+'
console.log(toNumberByMax(50, 99)) // 50
console.log(toNumberByMax(1000, 500, true, 'en-US')) // '500+'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};