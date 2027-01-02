import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/removeCommonPrefix - Remove common prefix`}),`
`,c.jsx(t.h1,{id:`removecommonprefix`,children:c.jsx(t.code,{children:`removeCommonPrefix`})}),`
`,c.jsxs(t.p,{children:[`Removes the common prefix from the beginning of the main string. If `,c.jsx(t.code,{children:`mainString`}),` starts with the full `,c.jsx(t.code,{children:`prefix`}),` or shares a partial leading character sequence with `,c.jsx(t.code,{children:`prefix`}),`, the matching leading characters are stripped, and the result is optionally trimmed.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mainString?: string | null`}),` — The main string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string | null`}),` — The prefix string to remove.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`trim?: boolean = true`}),` — If `,c.jsx(t.code,{children:`true`}),`, trims leading and trailing whitespace from the resulting string (defaults to `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`string`}),` — A new string without the common prefix.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { removeCommonPrefix } from '@dxtmisha/functional-basic'

console.log(removeCommonPrefix('Hello, world!', 'Hello, ')) // 'world!'
console.log(removeCommonPrefix('user_name', 'user_')) // 'name'
console.log(removeCommonPrefix('prefix   suffix   ', 'prefix', false)) // '   suffix   '
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};