import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/toCamelCaseFirst - Converting a string to CamelCase with a capital letter`}),`
`,c.jsx(t.h1,{id:`tocamelcasefirst`,children:c.jsx(t.code,{children:`toCamelCaseFirst`})}),`
`,c.jsxs(t.p,{children:[`Converts a text string to `,c.jsx(t.code,{children:`CamelCase`}),` format (PascalCase), where the first letter of the string is always capitalized. Internally delegates to `,c.jsx(t.code,{children:`toPascalCase`}),` (which uses `,c.jsx(t.code,{children:`toCamelCase`}),` to handle delimiters and special characters).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: string | null`}),` — The original string to convert.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`string`}),` — The string in `,c.jsx(t.code,{children:`CamelCase`}),` format with the first letter capitalized.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toCamelCaseFirst } from '@dxtmisha/functional-basic'

console.log(toCamelCaseFirst('hello world')) // 'HelloWorld'
console.log(toCamelCaseFirst('user-name')) // 'UserName'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};