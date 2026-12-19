import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/toKebabCase - Converting a string to kebab-case`}),`
`,c.jsx(n.h1,{id:`tokebabcase`,children:c.jsx(n.code,{children:`toKebabCase`})}),`
`,c.jsxs(n.p,{children:[`Converts an ASCII identifier to `,c.jsx(n.code,{children:`kebab-case`}),`: removes characters other than A–Z/a–z letters, digits, dashes, dots, underscores and spaces; replaces runs of spaces, dots and underscores with a dash and converts letter case. Existing dashes are preserved. Returns `,c.jsx(n.code,{children:`''`}),` for `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` and an empty string. Adjacent uppercase letters are grouped: `,c.jsx(n.code,{children:`XMLHttpRequest`}),` → `,c.jsx(n.code,{children:`xmlhttp-request`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: string | null`}),` — The original string to convert.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`string`}),` — The string in `,c.jsx(n.code,{children:`kebab-case`}),` format.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toKebabCase } from '@dxtmisha/functional-basic'

console.log(toKebabCase('Hello World')) // 'hello-world'
console.log(toKebabCase('userProfileData')) // 'user-profile-data'
console.log(toKebabCase('Some_Special@String')) // 'some-special-string'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};