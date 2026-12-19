import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/replaceTemplate - Substituting values into a template string`}),`
`,c.jsx(n.h1,{id:`replacetemplate`,children:c.jsx(n.code,{children:`replaceTemplate`})}),`
`,c.jsxs(n.p,{children:[`A simplified templating utility designed for a single type of replacement — `,c.jsx(n.code,{children:`[pattern]`}),` markers. Unlike the comprehensive `,c.jsx(n.code,{children:`applyTemplate`}),` function, which handles block tags (`,c.jsx(n.code,{children:`[tag]content[/tag]`}),`) and positional list macros (`,c.jsx(n.code,{children:`%d`}),`..`,c.jsx(n.code,{children:`%v`}),`), `,c.jsx(n.code,{children:`replaceTemplate`}),` focuses on fast, direct substitution of values and function returns from a key dictionary.`]}),`
`,c.jsx(n.p,{children:`If the marker's value is a function, it is automatically called, and its result is safely substituted into the string without modifying special replacement tokens.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — The template string containing markers (e.g., `,c.jsx(n.code,{children:`[name]`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replaces?: Record<string, FunctionOr<string | number | boolean | null | undefined>> | null`}),` — An object containing replacement data, where the key is the marker name inside brackets, and the value is a string, number, boolean, or a function returning a value.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`string`}),` — A new string with the substituted values.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { replaceTemplate } from '@dxtmisha/functional-basic'

const template = 'Hello, [name]! Page: [page]. Your balance: [balance].'
const data = {
  name: 'John',
  page: 1,
  balance: () => '$100' // The function is evaluated during substitution, literal $ is preserved
}

console.log(replaceTemplate(template, data)) 
// 'Hello, John! Page: 1. Your balance: $100.'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};