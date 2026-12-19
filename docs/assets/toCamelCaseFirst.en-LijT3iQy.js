import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/toCamelCaseFirst - Converting a string to CamelCase with a capital letter`}),`
`,c.jsx(n.h1,{id:`tocamelcasefirst`,children:c.jsx(n.code,{children:`toCamelCaseFirst`})}),`
`,c.jsxs(n.p,{children:[`Converts a text string to `,c.jsx(n.code,{children:`CamelCase`}),` format (PascalCase), where the first letter of the string is always capitalized. Internally delegates to `,c.jsx(n.code,{children:`toPascalCase`}),` (which uses `,c.jsx(n.code,{children:`toCamelCase`}),` to handle delimiters and special characters).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: string | null`}),` — The original string to convert.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`string`}),` — The string in `,c.jsx(n.code,{children:`CamelCase`}),` format with the first letter capitalized.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toCamelCaseFirst } from '@dxtmisha/functional-basic'

console.log(toCamelCaseFirst('hello world')) // 'HelloWorld'
console.log(toCamelCaseFirst('user-name')) // 'UserName'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};