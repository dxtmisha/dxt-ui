import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/toCamelCaseFirst - Converting a string to CamelCase with a capital letter`}),`
`,c.jsx(r.h1,{id:`tocamelcasefirst`,children:c.jsx(r.code,{children:`toCamelCaseFirst`})}),`
`,c.jsxs(r.p,{children:[`Converts a text string to `,c.jsx(r.code,{children:`CamelCase`}),` format (PascalCase), where the first letter of the string is always capitalized. Internally delegates to `,c.jsx(r.code,{children:`toPascalCase`}),` (which uses `,c.jsx(r.code,{children:`toCamelCase`}),` to handle delimiters and special characters).`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value?: string | null`}),` — The original string to convert.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`string`}),` — The string in `,c.jsx(r.code,{children:`CamelCase`}),` format with the first letter capitalized.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { toCamelCaseFirst } from '@dxtmisha/functional-basic'

console.log(toCamelCaseFirst('hello world')) // 'HelloWorld'
console.log(toCamelCaseFirst('user-name')) // 'UserName'
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};