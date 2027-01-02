import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/replaceTemplate - Substituting values into a template string`}),`
`,c.jsx(t.h1,{id:`replacetemplate`,children:c.jsx(t.code,{children:`replaceTemplate`})}),`
`,c.jsxs(t.p,{children:[`A simplified templating utility designed for a single type of replacement — `,c.jsx(t.code,{children:`[pattern]`}),` markers. Unlike the comprehensive `,c.jsx(t.code,{children:`applyTemplate`}),` function, which handles block tags (`,c.jsx(t.code,{children:`[tag]content[/tag]`}),`) and positional list macros (`,c.jsx(t.code,{children:`%d`}),`..`,c.jsx(t.code,{children:`%v`}),`), `,c.jsx(t.code,{children:`replaceTemplate`}),` focuses on fast, direct substitution of values and function returns from a key dictionary.`]}),`
`,c.jsx(t.p,{children:`If the marker's value is a function, it is automatically called, and its result is safely substituted into the string without modifying special replacement tokens.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T`}),` — The template string containing markers (e.g., `,c.jsx(t.code,{children:`[name]`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replaces?: Record<string, FunctionOr<string | number | boolean | null | undefined>> | null`}),` — An object containing replacement data, where the key is the marker name inside brackets, and the value is a string, number, boolean, or a function returning a value.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`string`}),` — A new string with the substituted values.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { replaceTemplate } from '@dxtmisha/functional-basic'

const template = 'Hello, [name]! Page: [page]. Your balance: [balance].'
const data = {
  name: 'John',
  page: 1,
  balance: () => '$100' // The function is evaluated during substitution, literal $ is preserved
}

console.log(replaceTemplate(template, data)) 
// 'Hello, John! Page: 1. Your balance: $100.'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};