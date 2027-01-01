import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/replaceTemplate - Substituting values into a template string`}),`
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};