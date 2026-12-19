import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/removeCommonPrefix - Remove common prefix`}),`
`,c.jsx(n.h1,{id:`removecommonprefix`,children:c.jsx(n.code,{children:`removeCommonPrefix`})}),`
`,c.jsxs(n.p,{children:[`Removes the common prefix from the beginning of the main string. If `,c.jsx(n.code,{children:`mainString`}),` starts with the full `,c.jsx(n.code,{children:`prefix`}),` or shares a partial leading character sequence with `,c.jsx(n.code,{children:`prefix`}),`, the matching leading characters are stripped, and the result is optionally trimmed.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mainString?: string | null`}),` — The main string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string | null`}),` — The prefix string to remove.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`trim?: boolean = true`}),` — If `,c.jsx(n.code,{children:`true`}),`, trims leading and trailing whitespace from the resulting string (defaults to `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`string`}),` — A new string without the common prefix.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { removeCommonPrefix } from '@dxtmisha/functional-basic'

console.log(removeCommonPrefix('Hello, world!', 'Hello, ')) // 'world!'
console.log(removeCommonPrefix('user_name', 'user_')) // 'name'
console.log(removeCommonPrefix('prefix   suffix   ', 'prefix', false)) // '   suffix   '
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};