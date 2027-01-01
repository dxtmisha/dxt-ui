import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/toKebabCase - Converting a string to kebab-case`}),`
`,c.jsx(t.h1,{id:`tokebabcase`,children:c.jsx(t.code,{children:`toKebabCase`})}),`
`,c.jsxs(t.p,{children:[`Converts an ASCII identifier to `,c.jsx(t.code,{children:`kebab-case`}),`: removes characters other than A–Z/a–z letters, digits, dashes, dots, underscores and spaces; replaces runs of spaces, dots and underscores with a dash and converts letter case. Existing dashes are preserved. Returns `,c.jsx(t.code,{children:`''`}),` for `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` and an empty string. Adjacent uppercase letters are grouped: `,c.jsx(t.code,{children:`XMLHttpRequest`}),` → `,c.jsx(t.code,{children:`xmlhttp-request`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: string | null`}),` — The original string to convert.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`string`}),` — The string in `,c.jsx(t.code,{children:`kebab-case`}),` format.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toKebabCase } from '@dxtmisha/functional-basic'

console.log(toKebabCase('Hello World')) // 'hello-world'
console.log(toKebabCase('userProfileData')) // 'user-profile-data'
console.log(toKebabCase('Some_Special@String')) // 'some-special-string'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};